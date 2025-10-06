import { z } from 'zod'

export const signUpSchema = z.object({
  username: z.string().min(3).max(20),
  email: z.string().email(),
  password: z.string().min(8),
  confirmPassword: z.string().min(8),
})

export type SignUpSchema = z.infer<typeof signUpSchema>