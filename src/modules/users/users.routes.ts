import type { FastifyInstance } from 'fastify'
import { CreateUserController } from './controllers/create-user.controller.js'
import { LoginUserController } from './controllers/login-user.controller.js'

export async function usersRoutes(app: FastifyInstance) {
  const createUserController = new CreateUserController()
  const loginUserController = new LoginUserController()

  app.post('/users', (request, reply) =>
    createUserController.handle(request, reply),
  )

  app.post('/users/login', (request, reply) =>
    loginUserController.handle(request, reply),
  )
}