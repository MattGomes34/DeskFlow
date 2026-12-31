import { z } from 'zod'

export const createTicketSchema = z.object({
  subject: z.string().min(5),
  description: z.string().min(10),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']),
  category: z.enum(['TECHNICAL', 'BILLING', 'ACCOUNT', 'GENERAL']),
})
