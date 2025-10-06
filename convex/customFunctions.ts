import {
  customMutation,
  customQuery,
} from 'convex-helpers/server/customFunctions'
import { v } from 'convex/values'
import { mutation, query } from './_generated/server'
import { getCurrentUser } from './users'

export const authQuery = customQuery(query, {
  args: { apiToken: v.id('api_tokens') },
  input: async (ctx) => {
    const user = await getCurrentUser(ctx)

    if (!user) {
      throw new Error('User not found')
    }

    return {
      ctx: { db: ctx.db, user },
      args: {},
    }
  },
})

export const authMutation = customMutation(mutation, {
  args: { apiToken: v.id('api_tokens') },
  input: async (ctx) => {
    const user = await getCurrentUser(ctx)

    if (!user) {
      throw new Error('User not found')
    }

    return {
      ctx: { db: ctx.db, user },
      args: {},
    }
  },
})
