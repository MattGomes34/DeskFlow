import type { FastifyReply, FastifyRequest } from 'fastify'
import { ListTicketsService } from '../services/list-tickets.service.js'
import { TicketsRepository } from '../repositories/tickets.repository.js'

export class ListTicketsController {
  async handle(request: FastifyRequest, reply: FastifyReply) {
    const listTicketsService = new ListTicketsService(
      new TicketsRepository(),
    )

    const tickets = await listTicketsService.execute({
      userId: request.user.sub,
      role: request.user.role,
    })

    return reply.status(200).send(tickets)
  }
}