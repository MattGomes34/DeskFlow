import { z } from 'zod'

export const assignTicketSchema = z.object({
  agentId: z.string().uuid(),
})