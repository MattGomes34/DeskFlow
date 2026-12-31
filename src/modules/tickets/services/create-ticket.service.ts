import { TicketsRepository } from '../repositories/tickets.repository.js'

interface CreateTicketServiceData {
  subject: string
  description: string
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'
  category: 'TECHNICAL' | 'BILLING' | 'ACCOUNT' | 'GENERAL'
  customerId: string
}

export class CreateTicketService {
  constructor(
    private ticketsRepository: TicketsRepository,
  ) {}

  async execute(data: CreateTicketServiceData) {
    const ticket = await this.ticketsRepository.create(data)

    return ticket
  }
}