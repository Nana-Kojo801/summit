import { defineSchema, defineTable } from 'convex/server'
import { v } from 'convex/values'

export default defineSchema({
  users: defineTable({
    username: v.string(),
    email: v.string(),
    image: v.string(),
    externalId: v.string(),
  }).index("byExternalId", ["externalId"]),
  practicePresets: defineTable({
    userId: v.id("users"),
    name: v.string(),
    config: v.object({
      selectedOperations: v.array(v.union(v.literal('+'), v.literal('-'), v.literal('x'), v.literal('/'))),
      questionCount: v.number(),
      timeLimit: v.number(),
      minNumber: v.number(),
      maxNumber: v.number(),
      sequenceType: v.union(v.literal('fixed'), v.literal('range')),
      sequenceLength: v.number(),
      minSequenceLength: v.number(),
      maxSequenceLength: v.number(),
      sequenceSpeed: v.number()
    })
  }).index("by_user", ["userId"])
})
