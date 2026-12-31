import { TicketsRepository } from '../repositories/tickets.repository.js'

interface ListTicketsServiceData {
  userId: string
  role: 'CUSTOMER' | 'AGENT' | 'ADMIN'
}

export class ListTicketsService {
  constructor(
    private ticketsRepository: TicketsRepository,
  ) {}

  async execute(data: ListTicketsServiceData) {
    const tickets = await this.ticketsRepository.findMany(
      data.userId,
      data.role,
    )

    return tickets
  }
}