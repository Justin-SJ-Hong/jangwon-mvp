import { existsSync } from 'node:fs'
import type { IncomingMessage } from 'node:http'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

type Handler = (request: Request) => Response | Promise<Response>

function readBody(req: IncomingMessage): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = []
    req.on('data', (c: Buffer) => chunks.push(c))
    req.on('end', () => resolve(Buffer.concat(chunks)))
    req.on('error', reject)
  })
}

/**
 * 로컬 개발용: /api/* 요청을 api/*.ts 의 GET/POST 함수로 넘긴다.
 * 배포(Vercel)에서는 Vercel 이 api/ 폴더를 서버 함수로 직접 실행하므로 이 플러그인은 쓰이지 않는다.
 */
function apiDevServer(): Plugin {
  return {
    name: 'jangwon-api-dev',
    apply: 'serve',
    configureServer(server) {
      const apiDir = path.resolve(server.config.root, 'api')
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/api/')) return next()
        const url = new URL(req.url, `http://${req.headers.host ?? 'localhost'}`)
        const route = url.pathname.slice('/api/'.length).replace(/\/$/, '')
        const send = (status: number, message: string) => {
          res.statusCode = status
          res.setHeader('content-type', 'application/json; charset=utf-8')
          res.end(JSON.stringify({ error: message }))
        }
        // api/_lib 같은 내부 모듈과 경로 이동(..)은 막는다. Vercel 도 _ 로 시작하는 파일은 함수로 만들지 않는다.
        if (!/^[a-z0-9-]+(\/[a-z0-9-]+)*$/i.test(route)) return send(404, 'Not found')
        const file = path.join(apiDir, `${route}.ts`)
        if (!existsSync(file)) return send(404, 'Not found')

        try {
          const mod = (await server.ssrLoadModule(file)) as Record<string, Handler | undefined>
          const method = (req.method ?? 'GET').toUpperCase()
          const handler = mod[method]
          if (typeof handler !== 'function') return send(405, 'Method not allowed')

          const headers = new Headers()
          for (const [k, v] of Object.entries(req.headers)) {
            if (typeof v === 'string') headers.set(k, v)
            else if (Array.isArray(v)) headers.set(k, v.join(', '))
          }
          const body = method === 'GET' || method === 'HEAD' ? undefined : new Uint8Array(await readBody(req))
          const response = await handler(new Request(url, { method, headers, body }))

          res.statusCode = response.status
          response.headers.forEach((value, key) => res.setHeader(key, value))
          res.end(Buffer.from(await response.arrayBuffer()))
        } catch (err) {
          server.config.logger.error(`[api] ${route}: ${(err as Error).stack ?? err}`)
          send(500, 'Internal error')
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // .env.local 의 서버용 값(DATABASE_URL, ADMIN_TOKEN 등)을 로컬 api 함수에서 읽을 수 있게 한다.
  // VITE_ 로 시작하지 않는 값은 브라우저 번들에 들어가지 않는다.
  for (const [key, value] of Object.entries(loadEnv(mode, process.cwd(), ''))) {
    process.env[key] ??= value
  }
  return {
    plugins: [react(), apiDevServer()],
  }
})
