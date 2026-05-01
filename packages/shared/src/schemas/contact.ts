import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().min(2, 'Nome muito curto'),
  email: z.string().email('E-mail inválido'),
  phone: z.string().optional(),
  subject: z.string().min(5, 'Assunto muito curto'),
  message: z.string().min(20, 'Mensagem muito curta').max(2000),
})

export type ContactInput = z.infer<typeof contactSchema>
