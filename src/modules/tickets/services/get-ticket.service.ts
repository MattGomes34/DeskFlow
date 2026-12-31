import { TicketsRepository } from '../repositories/tickets.repository.js'

export class GetTicketService {
  constructor(
    private ticketsRepository: TicketsRepository,
  ) {}

  async execute(id: string) {
    const ticket = await this.ticketsRepository.findById(id)

    if (!ticket) {
      throw new Error('Chamado não encontrado.')
    }

    return ticket
  }
}