/**
 * MOCK SCHEMA FILE FOR CIPHRA
 * This file contains all possible schemas for the mental math training app
 * Following Convex schema patterns and best practices
 */

import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // ============================================================================
  // USER MANAGEMENT
  // ============================================================================
  
  users: defineTable({
    clerkId: v.string(),
    username: v.string(),
    email: v.string(),
    displayName: v.optional(v.string()),
    bio: v.optional(v.string()),
    avatar: v.optional(v.string()), // Could be URL or pack reference
    level: v.number(),
    xp: v.number(),
    totalGamesPlayed: v.number(),
    gamesWon: v.number(),
    currentStreak: v.number(),
    longestStreak: v.number(),
    totalCorrectAnswers: v.number(),
    totalWrongAnswers: v.number(),
    averageResponseTime: v.number(), // in milliseconds
    rank: v.optional(v.string()), // Bronze, Silver, Gold, Platinum, Diamond, etc.
    coins: v.number(), // In-app currency
    premiumStatus: v.optional(v.object({
      active: v.boolean(),
      expiresAt: v.optional(v.number()),
      type: v.union(v.literal("monthly"), v.literal("lifetime")),
    })),
    preferences: v.object({
      theme: v.string(), // "light" | "dark" | "system"
      selectedTheme: v.optional(v.id("themes")),
      notifications: v.boolean(),
      sound: v.boolean(),
      language: v.string(),
    }),
    lastActiveAt: v.number(),
  })
    .index("clerkId", ["clerkId"])
    .index("username", ["username"])
    .index("email", ["email"])
    .index("rank", ["rank"])
    .index("level", ["level", "xp"]),

  // ============================================================================
  // PRACTICE & SESSIONS
  // ============================================================================
  
  practiceSessions: defineTable({
    userId: v.id("users"),
    mode: v.union(
      v.literal("addition"),
      v.literal("subtraction"),
      v.literal("multiplication"),
      v.literal("division"),
      v.literal("mixed")
    ),
    difficulty: v.union(
      v.literal("easy"),
      v.literal("medium"),
      v.literal("hard"),
      v.literal("expert")
    ),
    numberRange: v.object({
      min: v.number(),
      max: v.number(),
    }),
    timeLimit: v.optional(v.number()), // seconds per question
    totalQuestions: v.number(),
    correctAnswers: v.number(),
    wrongAnswers: v.number(),
    skippedAnswers: v.number(),
    averageResponseTime: v.number(),
    xpEarned: v.number(),
    coinsEarned: v.number(),
    completedAt: v.number(),
    duration: v.number(), // total session time in seconds
  })
    .index("userId", ["userId"])
    .index("userId_completedAt", ["userId", "completedAt"]),

  practiceAnswers: defineTable({
    sessionId: v.id("practiceSessions"),
    userId: v.id("users"),
    question: v.string(),
    correctAnswer: v.number(),
    userAnswer: v.optional(v.number()),
    isCorrect: v.boolean(),
    responseTime: v.number(), // milliseconds
    answeredAt: v.number(),
  })
    .index("sessionId", ["sessionId"])
    .index("userId", ["userId"]),

  // ============================================================================
  // DAILY CHALLENGES
  // ============================================================================
  
  dailyChallenges: defineTable({
    date: v.string(), // YYYY-MM-DD
    type: v.union(
      v.literal("speed_round"),
      v.literal("accuracy_test"),
      v.literal("endurance_mode"),
      v.literal("mixed_operations")
    ),
    difficulty: v.union(v.literal("easy"), v.literal("medium"), v.literal("hard")),
    questions: v.array(v.object({
      question: v.string(),
      answer: v.number(),
      operation: v.string(),
    })),
    timeLimit: v.number(),
    participantCount: v.number(),
    topScore: v.optional(v.number()),
  })
    .index("date", ["date"]),

  dailyChallengeAttempts: defineTable({
    challengeId: v.id("dailyChallenges"),
    userId: v.id("users"),
    score: v.number(),
    correctAnswers: v.number(),
    totalQuestions: v.number(),
    timeUsed: v.number(),
    completedAt: v.number(),
    rank: v.optional(v.number()), // User's rank in the leaderboard
  })
    .index("challengeId", ["challengeId"])
    .index("userId", ["userId"])
    .index("challengeId_score", ["challengeId", "score"]),

  // ============================================================================
  // MULTIPLAYER
  // ============================================================================
  
  gameRooms: defineTable({
    name: v.string(),
    hostId: v.id("users"),
    mode: v.union(
      v.literal("1v1"),
      v.literal("free_for_all"),
      v.literal("team_battle")
    ),
    status: v.union(
      v.literal("waiting"),
      v.literal("starting"),
      v.literal("in_progress"),
      v.literal("completed")
    ),
    gameType: v.union(
      v.literal("ranked"),
      v.literal("casual")
    ),
    difficulty: v.union(v.literal("easy"), v.literal("medium"), v.literal("hard")),
    maxPlayers: v.number(),
    currentPlayers: v.number(),
    isPrivate: v.boolean(),
    roomCode: v.optional(v.string()),
    settings: v.object({
      questionCount: v.number(),
      timePerQuestion: v.number(),
      operations: v.array(v.string()),
    }),
    startedAt: v.optional(v.number()),
    completedAt: v.optional(v.number()),
  })
    .index("status", ["status"])
    .index("hostId", ["hostId"])
    .index("roomCode", ["roomCode"])
    .index("gameType_status", ["gameType", "status"]),

  gameRoomPlayers: defineTable({
    roomId: v.id("gameRooms"),
    userId: v.id("users"),
    team: v.optional(v.union(v.literal("red"), v.literal("blue"))),
    score: v.number(),
    correctAnswers: v.number(),
    wrongAnswers: v.number(),
    averageResponseTime: v.number(),
    isReady: v.boolean(),
    placement: v.optional(v.number()), // Final rank/placement
    joinedAt: v.number(),
  })
    .index("roomId", ["roomId"])
    .index("userId", ["userId"])
    .index("roomId_score", ["roomId", "score"]),

  gameRoomMessages: defineTable({
    roomId: v.id("gameRooms"),
    userId: v.id("users"),
    message: v.string(),
    type: v.union(v.literal("chat"), v.literal("system")),
    sentAt: v.number(),
  })
    .index("roomId", ["roomId"])
    .index("roomId_sentAt", ["roomId", "sentAt"]),

  // ============================================================================
  // TOURNAMENTS
  // ============================================================================
  
  tournaments: defineTable({
    name: v.string(),
    description: v.string(),
    type: v.union(v.literal("weekly"), v.literal("seasonal"), v.literal("special")),
    status: v.union(
      v.literal("upcoming"),
      v.literal("registration"),
      v.literal("in_progress"),
      v.literal("completed")
    ),
    format: v.union(
      v.literal("single_elimination"),
      v.literal("double_elimination"),
      v.literal("round_robin"),
      v.literal("swiss")
    ),
    maxParticipants: v.number(),
    currentParticipants: v.number(),
    entryFee: v.optional(v.number()), // coins
    prizes: v.array(v.object({
      rank: v.number(),
      coins: v.optional(v.number()),
      items: v.optional(v.array(v.string())),
      title: v.optional(v.string()),
    })),
    startDate: v.number(),
    endDate: v.number(),
    registrationDeadline: v.number(),
  })
    .index("status", ["status"])
    .index("type", ["type"])
    .index("startDate", ["startDate"]),

  tournamentParticipants: defineTable({
    tournamentId: v.id("tournaments"),
    userId: v.id("users"),
    seed: v.optional(v.number()),
    currentRound: v.number(),
    wins: v.number(),
    losses: v.number(),
    totalScore: v.number(),
    isEliminated: v.boolean(),
    finalPlacement: v.optional(v.number()),
    registeredAt: v.number(),
  })
    .index("tournamentId", ["tournamentId"])
    .index("userId", ["userId"])
    .index("tournamentId_totalScore", ["tournamentId", "totalScore"]),

  tournamentMatches: defineTable({
    tournamentId: v.id("tournaments"),
    round: v.number(),
    matchNumber: v.number(),
    player1Id: v.id("users"),
    player2Id: v.id("users"),
    player1Score: v.optional(v.number()),
    player2Score: v.optional(v.number()),
    winnerId: v.optional(v.id("users")),
    status: v.union(
      v.literal("scheduled"),
      v.literal("in_progress"),
      v.literal("completed")
    ),
    scheduledAt: v.number(),
    completedAt: v.optional(v.number()),
  })
    .index("tournamentId", ["tournamentId"])
    .index("tournamentId_round", ["tournamentId", "round"])
    .index("player1Id", ["player1Id"])
    .index("player2Id", ["player2Id"]),

  // ============================================================================
  // MINI-GAMES
  // ============================================================================
  
  miniGameScores: defineTable({
    userId: v.id("users"),
    gameType: v.union(
      v.literal("number_memory"),
      v.literal("pattern_match"),
      v.literal("quick_calculate"),
      v.literal("equation_builder"),
      v.literal("number_sequence")
    ),
    score: v.number(),
    level: v.number(),
    duration: v.number(),
    completedAt: v.number(),
  })
    .index("userId", ["userId"])
    .index("gameType", ["gameType"])
    .index("gameType_score", ["gameType", "score"]),

  // ============================================================================
  // ACHIEVEMENTS & BADGES
  // ============================================================================
  
  achievements: defineTable({
    name: v.string(),
    description: v.string(),
    category: v.union(
      v.literal("practice"),
      v.literal("multiplayer"),
      v.literal("social"),
      v.literal("special"),
      v.literal("milestone")
    ),
    icon: v.string(),
    rarity: v.union(
      v.literal("common"),
      v.literal("rare"),
      v.literal("epic"),
      v.literal("legendary")
    ),
    requirements: v.object({
      type: v.string(),
      target: v.number(),
      description: v.string(),
    }),
    xpReward: v.number(),
    coinReward: v.number(),
  })
    .index("category", ["category"])
    .index("rarity", ["rarity"]),

  userAchievements: defineTable({
    userId: v.id("users"),
    achievementId: v.id("achievements"),
    progress: v.number(),
    isCompleted: v.boolean(),
    completedAt: v.optional(v.number()),
    unlockedAt: v.number(),
  })
    .index("userId", ["userId"])
    .index("achievementId", ["achievementId"])
    .index("userId_isCompleted", ["userId", "isCompleted"]),

  // ============================================================================
  // LEADERBOARDS
  // ============================================================================
  
  leaderboardEntries: defineTable({
    userId: v.id("users"),
    leaderboardType: v.union(
      v.literal("global_xp"),
      v.literal("weekly_score"),
      v.literal("monthly_wins"),
      v.literal("daily_challenge"),
      v.literal("practice_accuracy")
    ),
    score: v.number(),
    rank: v.number(),
    period: v.string(), // "all-time", "2024-W01", "2024-01", etc.
    lastUpdated: v.number(),
  })
    .index("leaderboardType", ["leaderboardType"])
    .index("period", ["period"])
    .index("leaderboardType_period_score", ["leaderboardType", "period", "score"]),

  // ============================================================================
  // SOCIAL FEATURES
  // ============================================================================
  
  friendships: defineTable({
    userId: v.id("users"),
    friendId: v.id("users"),
    status: v.union(
      v.literal("pending"),
      v.literal("accepted"),
      v.literal("blocked")
    ),
    createdAt: v.number(),
    acceptedAt: v.optional(v.number()),
  })
    .index("userId", ["userId"])
    .index("friendId", ["friendId"])
    .index("userId_status", ["userId", "status"]),

  // ============================================================================
  // STORE & COSMETICS
  // ============================================================================
  
  themes: defineTable({
    name: v.string(),
    description: v.string(),
    preview: v.string(), // Gradient or image URL
    rarity: v.union(v.literal("common"), v.literal("rare"), v.literal("epic")),
    price: v.number(), // in coins
    isPremium: v.boolean(),
    colors: v.object({
      primary: v.string(),
      secondary: v.string(),
      accent: v.string(),
    }),
    availableFrom: v.optional(v.number()),
    availableUntil: v.optional(v.number()),
  })
    .index("rarity", ["rarity"])
    .index("isPremium", ["isPremium"]),

  avatarPacks: defineTable({
    name: v.string(),
    description: v.string(),
    count: v.number(),
    preview: v.array(v.string()), // Array of avatar URLs
    price: v.number(),
    isPremium: v.boolean(),
  })
    .index("isPremium", ["isPremium"]),

  userInventory: defineTable({
    userId: v.id("users"),
    itemType: v.union(v.literal("theme"), v.literal("avatar"), v.literal("badge")),
    itemId: v.string(), // Reference to themes, avatarPacks, etc.
    purchasedAt: v.number(),
    isEquipped: v.boolean(),
  })
    .index("userId", ["userId"])
    .index("userId_itemType", ["userId", "itemType"]),

  transactions: defineTable({
    userId: v.id("users"),
    type: v.union(
      v.literal("purchase"),
      v.literal("reward"),
      v.literal("refund"),
      v.literal("subscription")
    ),
    amount: v.number(), // coins or actual currency
    currency: v.union(v.literal("coins"), v.literal("usd")),
    description: v.string(),
    itemId: v.optional(v.string()),
    status: v.union(v.literal("pending"), v.literal("completed"), v.literal("failed")),
    createdAt: v.number(),
  })
    .index("userId", ["userId"])
    .index("userId_createdAt", ["userId", "createdAt"]),

  // ============================================================================
  // NOTIFICATIONS
  // ============================================================================
  
  notifications: defineTable({
    userId: v.id("users"),
    type: v.union(
      v.literal("friend_request"),
      v.literal("game_invite"),
      v.literal("achievement_unlocked"),
      v.literal("tournament_reminder"),
      v.literal("daily_challenge"),
      v.literal("level_up"),
      v.literal("system")
    ),
    title: v.string(),
    message: v.string(),
    data: v.optional(v.any()), // Additional data for the notification
    isRead: v.boolean(),
    createdAt: v.number(),
  })
    .index("userId", ["userId"])
    .index("userId_isRead", ["userId", "isRead"])
    .index("userId_createdAt", ["userId", "createdAt"]),

  // ============================================================================
  // ANALYTICS & STATS
  // ============================================================================
  
  userStats: defineTable({
    userId: v.id("users"),
    statType: v.union(
      v.literal("daily_activity"),
      v.literal("operation_accuracy"),
      v.literal("time_distribution"),
      v.literal("progress_tracking")
    ),
    date: v.string(), // YYYY-MM-DD
    data: v.any(), // Flexible stat data structure
    updatedAt: v.number(),
  })
    .index("userId", ["userId"])
    .index("userId_date", ["userId", "date"])
    .index("userId_statType", ["userId", "statType"]),

  // ============================================================================
  // APP CONFIGURATION
  // ============================================================================
  
  appConfig: defineTable({
    key: v.string(),
    value: v.any(),
    description: v.string(),
    updatedAt: v.number(),
  })
    .index("key", ["key"]),
});

