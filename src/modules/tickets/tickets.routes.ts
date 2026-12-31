import type { FastifyInstance } from 'fastify'
import { CreateTicketController } from './controllers/create-ticket.controller.js'
import { ListTicketsController } from './controllers/list-tickets.controller.js'
import { GetTicketController } from './controllers/get-ticket.controller.js'
import { UpdateTicketStatusController } from './controllers/update-ticket-status.controller.js'
import { CreateTicketCommentController } from './controllers/create-ticket-comment.controller.js'
import { AssignTicketController } from './controllers/assign-ticket.controller.js'

export async function ticketsRoutes(app: FastifyInstance) {
  const createTicketController = new CreateTicketController()
  const listTicketsController = new ListTicketsController()
  const getTicketController = new GetTicketController()
  const updateTicketStatusController = new UpdateTicketStatusController()
  const createTicketCommentController = new CreateTicketCommentController()
  const assignTicketController = new AssignTicketController()

  app.post(
    '/tickets',
    {
      preHandler: [app.authenticate],
    },
    (request, reply) => createTicketController.handle(request, reply),
  )

  app.get(
    '/tickets',
    {
      preHandler: [app.authenticate],
    },
    (request, reply) => listTicketsController.handle(request, reply),
  )

  app.get<{ Params: { id: string } }>(
    '/tickets/:id',
    {
      preHandler: [app.authenticate],
    },
    (request, reply) => getTicketController.handle(request, reply),
  )

  app.patch<{ Params: { id: string } }>(
    '/tickets/:id/status',
    {
      preHandler: [app.authenticate],
    },
    (request, reply) => updateTicketStatusController.handle(request, reply),
  )

  app.post<{ Params: { id: string } }>(
    '/tickets/:id/comments',
    {
      preHandler: [app.authenticate],
    },
    (request, reply) => createTicketCommentController.handle(request, reply),
  )

  app.patch<{ Params: { id: string } }>(
    '/tickets/:id/assign',
    {
      preHandler: [app.authenticate],
    },
    (request, reply) => assignTicketController.handle(request, reply),
  )
}