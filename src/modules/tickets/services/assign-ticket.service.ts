import { AssignTicketRepository } from '../repositories/assign-ticket.repository.js'
import { TicketsRepository } from '../repositories/tickets.repository.js'

export class AssignTicketService {
  constructor(
    private assignTicketRepository: AssignTicketRepository,
    private ticketsRepository: TicketsRepository,
  ) {}

  async execute(ticketId: string, agentId: string) {
    const ticket = await this.ticketsRepository.findById(ticketId)

    if (!ticket) {
      throw new Error('Chamado não encontrado.')
    }

    const agent = await this.assignTicketRepository.findAgentById(agentId)

    if (!agent) {
      throw new Error('Agente não encontrado.')
    }

    return this.assignTicketRepository.assign(ticketId, agentId)
  }
}