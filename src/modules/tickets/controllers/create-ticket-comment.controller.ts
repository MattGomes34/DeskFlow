
import type { FastifyReply, FastifyRequest } from 'fastify'
import { CreateTicketCommentService } from '../services/create-ticket-comment.service.js'
import { TicketsRepository } from '../repositories/tickets.repository.js'
import { createTicketCommentSchema } from '../schemas/create-ticket-comment.schema.js'

export class CreateTicketCommentController {
  async handle(
    request: FastifyRequest<{
      Params: { id: string }
    }>,
    reply: FastifyReply,
  ) {
    const data = createTicketCommentSchema.parse(request.body)

    const ticketRepository = new TicketsRepository()
    const createTicketCommentService = new CreateTicketCommentService(
      ticketRepository,
    )

    const ticket = await ticketRepository.findById(request.params.id)

    if (!ticket) {
      return reply.status(404).send({
        message: 'Chamado não encontrado.',
      })
    }

    if (
      request.user.role === 'CUSTOMER' &&
      ticket.customerId !== request.user.sub
    ) {
      return reply.status(403).send({
        message: 'Você não tem permissão para comentar neste chamado.',
      })
    }

    if (
      request.user.role === 'AGENT' &&
      ticket.agentId !== request.user.sub &&
      ticket.agentId !== null
    ) {
      return reply.status(403).send({
        message: 'Você não tem permissão para comentar neste chamado.',
      })
    }

    const comment = await createTicketCommentService.execute({
      ticketId: request.params.id,
      authorId: request.user.sub,
      content: data.content,
    })

    return reply.status(201).send(comment)
  }
}
