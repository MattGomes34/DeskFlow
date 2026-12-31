import type { FastifyReply, FastifyRequest } from 'fastify'
import { CreateUserService } from '../services/create-user.service.js'
import { UsersRepository } from '../repositories/users.repository.js'
import { createUserSchema } from '../schemas/create-user.schema.js'

export class CreateUserController {
  async handle(request: FastifyRequest, reply: FastifyReply) {
    const data = createUserSchema.parse(request.body)

    const usersRepository = new UsersRepository()
    const createUserService = new CreateUserService(usersRepository)

    const user = await createUserService.execute(data)

    return reply.status(201).send(user)
  }
}