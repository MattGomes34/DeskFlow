import type { FastifyReply, FastifyRequest } from 'fastify'
import { GetTicketService } from '../services/get-ticket.service.js'
import { TicketsRepository } from '../repositories/tickets.repository.js'

export class GetTicketController {
  async handle(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply,
  ) {
    const getTicketService = new GetTicketService(
      new TicketsRepository(),
    )

    const ticket = await getTicketService.execute(request.params.id)

    if (
      request.user.role === 'CUSTOMER' &&
      ticket.customerId !== request.user.sub
    ) {
      return reply.status(403).send({
        message: 'Você não tem permissão para acessar este chamado.',
      })
    }

    if (
      request.user.role === 'AGENT' &&
      ticket.agentId !== request.user.sub &&
      ticket.agentId !== null
    ) {
      return reply.status(403).send({
        message: 'Você não tem permissão para acessar este chamado.',
      })
    }

    return reply.status(200).send(ticket)
  }
}