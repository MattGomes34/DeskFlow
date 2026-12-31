import 'fastify'
import type { FastifyRequest, FastifyReply } from 'fastify'

declare module 'fastify' {
  interface FastifyInstance {
    authenticate: (
      request: FastifyRequest,
      reply: FastifyReply,
    ) => Promise<void>
  }
}

declare module '@fastify/jwt' {
  interface FastifyJWT {
    payload: {
      sub: string
      role: 'CUSTOMER' | 'AGENT' | 'ADMIN'
    }
    user: {
      sub: string
      role: 'CUSTOMER' | 'AGENT' | 'ADMIN'
    }
  }
}