import { prisma } from '../../../lib/prisma.js'

export class AssignTicketRepository {
  async findAgentById(agentId: string) {
    return prisma.user.findFirst({
      where: {
        id: agentId,
        role: 'AGENT',
      },
    })
  }

  async assign(ticketId: string, agentId: string) {
    return prisma.ticket.update({
      where: {
        id: ticketId,
      },
      data: {
        agentId,
      },
    })
  }
}