
import { prisma } from '../../../lib/prisma.js'

interface CreateTicketRepositoryData {
  subject: string
  description: string
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'
  category: 'TECHNICAL' | 'BILLING' | 'ACCOUNT' | 'GENERAL'
  customerId: string
}

type TicketStatus =
  | 'OPEN'
  | 'IN_PROGRESS'
  | 'WAITING_CUSTOMER'
  | 'CLOSED'

export class TicketsRepository {
  async create(data: CreateTicketRepositoryData) {
    return prisma.ticket.create({
      data: {
        subject: data.subject,
        description: data.description,
        priority: data.priority,
        category: data.category,
        customerId: data.customerId,
      },
      select: {
        id: true,
        subject: true,
        description: true,
        status: true,
        priority: true,
        category: true,
        createdAt: true,
        customerId: true,
      },
    })
  }

  async findMany(userId: string, role: 'CUSTOMER' | 'AGENT' | 'ADMIN') {
    const where =
      role === 'CUSTOMER'
        ? { customerId: userId }
        : role === 'AGENT'
          ? {
              OR: [
                { agentId: userId },
                { agentId: null },
              ],
            }
          : {}

    return prisma.ticket.findMany({
      where,
      orderBy: {
        createdAt: 'desc',
      },
      select: {
        id: true,
        subject: true,
        description: true,
        status: true,
        priority: true,
        category: true,
        createdAt: true,
        customerId: true,
        agentId: true,
      },
    })
  }

  async findById(id: string) {
    return prisma.ticket.findUnique({
      where: {
        id,
      },
      include: {
        comments: true,
        history: true,
      },
    })
  }

  async updateStatus(
    id: string,
    status: TicketStatus,
    userId: string,
  ) {
    return prisma.$transaction(async (transaction) => {
      const ticket = await transaction.ticket.update({
        where: {
          id,
        },
        data: {
          status,
          closedAt: status === 'CLOSED' ? new Date() : null,
        },
      })

      await transaction.ticketHistory.create({
        data: {
          action: `Status alterado para ${status}`,
          ticketId: id,
          userId,
        },
      })

      return ticket
    })
  }

  async createComment(
    ticketId: string,
    authorId: string,
    content: string,
  ) {
    return prisma.ticketComment.create({
      data: {
        ticketId,
        authorId,
        content,
      },
      select: {
        id: true,
        content: true,
        createdAt: true,
        ticketId: true,
        authorId: true,
      },
    })
  }
}
