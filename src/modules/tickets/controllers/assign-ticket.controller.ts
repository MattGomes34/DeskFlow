import type { FastifyReply, FastifyRequest } from 'fastify'
import { AssignTicketService } from '../services/assign-ticket.service.js'
import { AssignTicketRepository } from '../repositories/assign-ticket.repository.js'
import { TicketsRepository } from '../repositories/tickets.repository.js'
import { assignTicketSchema } from '../schemas/assign-ticket.schema.js'

export class AssignTicketController {
  async handle(
    request: FastifyRequest<{
      Params: { id: string }
    }>,
    reply: FastifyReply,
  ) {
    if (
      request.user.role !== 'AGENT' &&
      request.user.role !== 'ADMIN'
    ) {
      return reply.status(403).send({
        message: 'Você não tem permissão para atribuir chamados.',
      })
    }

    const data = assignTicketSchema.parse(request.body)

    const assignTicketService = new AssignTicketService(
      new AssignTicketRepository(),
      new TicketsRepository(),
    )

    const ticket = await assignTicketService.execute(
      request.params.id,
      data.agentId,
    )

    return reply.status(200).send(ticket)
  }
}