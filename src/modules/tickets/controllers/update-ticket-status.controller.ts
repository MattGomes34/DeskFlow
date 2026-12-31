
import type { FastifyReply, FastifyRequest } from 'fastify'
import { UpdateTicketStatusService } from '../services/update-ticket-status.service.js'
import { TicketsRepository } from '../repositories/tickets.repository.js'
import { updateTicketStatusSchema } from '../schemas/update-ticket-status.schema.js'

export class UpdateTicketStatusController {
  async handle(
    request: FastifyRequest<{
      Params: { id: string }
    }>,
    reply: FastifyReply,
  ) {
    const data = updateTicketStatusSchema.parse(request.body)

    if (
      request.user.role !== 'AGENT' &&
      request.user.role !== 'ADMIN'
    ) {
      return reply.status(403).send({
        message: 'Você não tem permissão para atualizar chamados.',
      })
    }

    const updateTicketStatusService = new UpdateTicketStatusService(
      new TicketsRepository(),
    )

    const ticket = await updateTicketStatusService.execute(
      request.params.id,
      data.status,
      request.user.sub,
    )

    return reply.status(200).send(ticket)
  }
}
