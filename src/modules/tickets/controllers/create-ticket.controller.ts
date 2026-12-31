import type { FastifyReply, FastifyRequest } from 'fastify'
import { CreateTicketService } from '../services/create-ticket.service.js'
import { TicketsRepository } from '../repositories/tickets.repository.js'
import { createTicketSchema } from '../schemas/create-ticket.schema.js'

export class CreateTicketController {
  async handle(request: FastifyRequest, reply: FastifyReply) {
    const data = createTicketSchema.parse(request.body)

    const customerId = request.user.sub

    const ticketsRepository = new TicketsRepository()
    const createTicketService = new CreateTicketService(ticketsRepository)

    const ticket = await createTicketService.execute({
      ...data,
      customerId,
    })

    return reply.status(201).send(ticket)
  }
}