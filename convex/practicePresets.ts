import { v } from 'convex/values'
import { authMutation, authQuery } from './customFunctions'

export const getPresets = authQuery({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query('practicePresets')
      .withIndex('by_user', (q) => q.eq('userId', ctx.user._id))
      .collect()
  },
})

export const addPreset = authMutation({
  args: {
    name: v.string(),
    config: v.object({
      selectedOperations: v.array(
        v.union(v.literal('+'), v.literal('-'), v.literal('x'), v.literal('/')),
      ),
      questionCount: v.number(),
      timeLimit: v.number(),
      minNumber: v.number(),
      maxNumber: v.number(),
      sequenceType: v.union(v.literal('fixed'), v.literal('range')),
      sequenceLength: v.number(),
      minSequenceLength: v.number(),
      maxSequenceLength: v.number(),
      sequenceSpeed: v.number(),
    }),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert('practicePresets', {
      userId: ctx.user._id,
      name: args.name,
      config: args.config,
    })
  },
})

export const deletePreset = authMutation({
  args: { presetId: v.id('practicePresets') },
  handler: async (ctx, { presetId }) => {
    await ctx.db.delete(presetId)
  },
})
