
import { TicketsRepository } from '../repositories/tickets.repository.js'

interface CreateTicketCommentServiceData {
  ticketId: string
  authorId: string
  content: string
}

export class CreateTicketCommentService {
  constructor(
    private ticketsRepository: TicketsRepository,
  ) {}

  async execute(data: CreateTicketCommentServiceData) {
    const ticket = await this.ticketsRepository.findById(data.ticketId)

    if (!ticket) {
      throw new Error('Chamado não encontrado.')
    }

    return this.ticketsRepository.createComment(
      data.ticketId,
      data.authorId,
      data.content,
    )
  }
}
