
import { TicketsRepository } from '../repositories/tickets.repository.js'

type TicketStatus =
  | 'OPEN'
  | 'IN_PROGRESS'
  | 'WAITING_CUSTOMER'
  | 'CLOSED'

export class UpdateTicketStatusService {
  constructor(
    private ticketsRepository: TicketsRepository,
  ) {}

  async execute(id: string, status: TicketStatus, userId: string) {
    const ticket = await this.ticketsRepository.findById(id)

    if (!ticket) {
      throw new Error('Chamado não encontrado.')
    }

    return this.ticketsRepository.updateStatus(id, status, userId)
  }
}
