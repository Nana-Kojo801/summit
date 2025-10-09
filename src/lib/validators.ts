import { z } from 'zod'

export const practiceSchema = z.object({
  selectedOperations: z
    .array(z.enum(['+', '-', 'x', '/']))
    .min(1, 'Select at least one operation'),
  
  timeLimit: z
    .number({
      error: 'Time limit is required',
    })
    .min(0, 'Time limit cannot be negative'),
  
  questionCount: z
    .number({
      error: 'Question count is required',
    })
    .int('Question count must be a whole number')
    .min(1, 'Must have at least 1 question')
    .max(100, 'Maximum 100 questions allowed'),
  
  minNumber: z
    .number({
      error: 'Minimum number is required',
    })
    .int('Must be a whole number'),
  
  maxNumber: z
    .number({
      error: 'Maximum number is required',
    })
    .int('Must be a whole number'),
  
  sequenceType: z.enum(['range', 'fixed'], {
    error: 'Sequence type is required',
  }),
  
  sequenceLength: z
    .number({
      error: 'Sequence length is required',
    })
    .int('Must be a whole number')
    .min(1, 'Sequence length must be at least 1')
    .max(20, 'Maximum sequence length is 20'),
  
  minSequenceLength: z
    .number({
      error: 'Minimum sequence length is required',
    })
    .int('Must be a whole number')
    .min(1, 'Must be at least 1'),
  
  maxSequenceLength: z
    .number({
      error: 'Maximum sequence length is required',
    })
    .int('Must be a whole number')
    .min(1, 'Must be at least 1')
    .max(20, 'Maximum sequence length is 20'),
  
  sequenceSpeed: z
    .number({
      error: 'Display interval is required',
    })
    .int('Must be a whole number')
    .min(100, 'Minimum interval is 100ms')
    .max(10000, 'Maximum interval is 10 seconds'),
})
.refine((data) => data.maxNumber >= data.minNumber, {
  message: 'Maximum must be greater than or equal to minimum',
  path: ['maxNumber'],
})
.refine((data) => data.maxSequenceLength >= data.minSequenceLength, {
  message: 'Max length must be greater than or equal to min length',
  path: ['maxSequenceLength'],
});

export type PracticeSchema = z.infer<typeof practiceSchema>
