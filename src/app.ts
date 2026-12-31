import 'dotenv/config'
import Fastify from 'fastify'
import jwt from '@fastify/jwt'
import { usersRoutes } from './modules/users/users.routes.js'
import { ticketsRoutes } from './modules/tickets/tickets.routes.js'

export const app = Fastify({
  logger: true,
})

app.register(jwt, {
  secret: process.env.JWT_SECRET!,
})

app.decorate('authenticate', async (request, reply) => {
  try {
    await request.jwtVerify()
  } catch {
    return reply.status(401).send({
      message: 'Não autorizado.',
    })
  }
})

app.register(usersRoutes)
app.register(ticketsRoutes)