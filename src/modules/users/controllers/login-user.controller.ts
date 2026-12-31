import type { FastifyReply, FastifyRequest } from 'fastify'
import { LoginUserService } from '../services/login-user.service.js'
import { UsersRepository } from '../repositories/users.repository.js'
import { loginUserSchema } from '../schemas/login-user.schema.js'

export class LoginUserController {
  async handle(request: FastifyRequest, reply: FastifyReply) {
    const data = loginUserSchema.parse(request.body)

    const usersRepository = new UsersRepository()
    const loginUserService = new LoginUserService(usersRepository)

    const user = await loginUserService.execute(data)

    const token = await reply.jwtSign({
      sub: user.id,
      role: user.role,
    })

    return reply.status(200).send({
      user,
      token,
    })
  }
}