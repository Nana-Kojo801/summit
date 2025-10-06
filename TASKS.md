# Ciphra - Development Tasks

This document outlines all the tasks needed to implement the full functionality of the Ciphra mental math application.

## Phase 1: Backend Setup & Database Schema

### 1.1 Convex Setup & Schema Definition
- [ ] Set up Convex project configuration
- [ ] Define `users` table schema
  - [ ] Fields: name, email, username, avatarUrl, createdAt
  - [ ] Add indices for email and username lookups
- [ ] Define `sessions` table schema
  - [ ] Fields: userId, sessionToken, expiresAt
  - [ ] Add index for sessionToken
- [ ] Define `userStats` table schema
  - [ ] Fields: userId, totalGames, wins, losses, draws, currentStreak, longestStreak, eloRating, accuracy, averageSpeed
- [ ] Define `friends` table schema
  - [ ] Fields: userId, friendId, status (pending/accepted/blocked), createdAt
  - [ ] Add indices for efficient friend lookups
- [ ] Define `messages` table schema
  - [ ] Fields: senderId, receiverId, content, createdAt, read
  - [ ] Add index for chat queries
- [ ] Define `practiceHistory` table schema
  - [ ] Fields: userId, operation, difficulty, score, accuracy, completedAt
- [ ] Define `dailyChallenges` table schema
  - [ ] Fields: date, sequence, correctAnswer, participants (array)
- [ ] Define `dailyChallengeResults` table schema
  - [ ] Fields: challengeId, userId, timeToComplete, attempts, completed, rank, createdAt
- [ ] Define `multiplayerMatches` table schema
  - [ ] Fields: roomCode, hostId, status (waiting/active/completed), players (array), winnerId, startedAt, completedAt
- [ ] Define `matchQuestions` table schema
  - [ ] Fields: matchId, sequence, correctAnswer, questionNumber
- [ ] Define `matchResults` table schema
  - [ ] Fields: matchId, userId, answers (array), timePerQuestion (array), score, accuracy
- [ ] Define `achievements` table schema
  - [ ] Fields: userId, achievementType, unlockedAt, progress
- [ ] Define `subscriptions` table schema
  - [ ] Fields: userId, plan (free/monthly/annual), status, startedAt, expiresAt
- [ ] Define `store` table schema
  - [ ] Fields: userId, ownedThemes (array), ownedAvatars (array), ownedEffects (array), activetheme, activeAvatar

### 1.2 Authentication System
- [ ] Implement user registration mutation
  - [ ] Validate username uniqueness
  - [ ] Validate email format and uniqueness
  - [ ] Hash password with bcrypt or similar
  - [ ] Create user record
  - [ ] Initialize user stats
- [ ] Implement user login mutation
  - [ ] Validate credentials
  - [ ] Generate session token
  - [ ] Return user data and token
- [ ] Implement logout mutation
  - [ ] Invalidate session token
- [ ] Implement session validation query
  - [ ] Check if session is valid and not expired
  - [ ] Return current user data
- [ ] Implement password reset flow
  - [ ] Generate reset token
  - [ ] Send reset email (placeholder)
  - [ ] Validate reset token and update password

## Phase 2: Core Game Logic

### 2.1 Practice Mode
- [ ] Create number sequence generator function
  - [ ] Support different operations (+, -, ×, ÷)
  - [ ] Support difficulty levels (easy, medium, hard, expert)
  - [ ] Support custom number ranges
  - [ ] Return sequence and correct answer
- [ ] Implement practice session mutation
  - [ ] Store session results
  - [ ] Update user stats
  - [ ] Track operation-specific performance
- [ ] Create practice history query
  - [ ] Filter by date range
  - [ ] Filter by operation type
  - [ ] Return paginated results

### 2.2 Daily Challenge System
- [ ] Create daily challenge generator function
  - [ ] Run as scheduled function (cron job) at midnight UTC
  - [ ] Generate unique sequence for the day
  - [ ] Store in dailyChallenges table
- [ ] Implement submit daily challenge mutation
  - [ ] Validate answer
  - [ ] Record time taken
  - [ ] Calculate rank among participants
  - [ ] Award achievements if applicable
- [ ] Create daily challenge leaderboard query
  - [ ] Sort by time to complete
  - [ ] Return top 100 or filter by friends
- [ ] Create get today's challenge query
  - [ ] Return current challenge
  - [ ] Include user's completion status

### 2.3 Multiplayer System
- [ ] Implement create room mutation
  - [ ] Generate unique room code (6 characters)
  - [ ] Set host as creator
  - [ ] Initialize match state
- [ ] Implement join room mutation
  - [ ] Validate room code
  - [ ] Check room capacity
  - [ ] Add player to room
- [ ] Implement leave room mutation
  - [ ] Remove player from room
  - [ ] Transfer host if current host leaves
  - [ ] Close room if empty
- [ ] Implement start match mutation
  - [ ] Generate questions for match
  - [ ] Update match status to active
  - [ ] Notify all players
- [ ] Implement submit answer mutation
  - [ ] Validate answer
  - [ ] Record time taken
  - [ ] Check if all players finished
  - [ ] Calculate scores and update ELO
- [ ] Create match history query
  - [ ] Filter by user
  - [ ] Return recent matches with results
- [ ] Create active rooms query
  - [ ] Return public rooms that are waiting for players
  - [ ] Include player count and host info

### 2.4 ELO Rating System
- [ ] Implement ELO calculation function
  - [ ] Calculate expected score based on rating difference
  - [ ] Update ratings after match completion
  - [ ] Apply K-factor (sensitivity)
- [ ] Implement rating history tracking
  - [ ] Store rating changes over time
  - [ ] Query for rating trend graph

## Phase 3: Social Features

### 3.1 Friends System
- [ ] Implement send friend request mutation
  - [ ] Validate user exists
  - [ ] Check not already friends
  - [ ] Create pending friend record
  - [ ] Send notification
- [ ] Implement accept friend request mutation
  - [ ] Update friend status to accepted
  - [ ] Create reciprocal friend record
- [ ] Implement reject friend request mutation
  - [ ] Remove friend request
- [ ] Implement remove friend mutation
  - [ ] Delete both friend records
- [ ] Create friends list query
  - [ ] Filter by status
  - [ ] Include online status
- [ ] Create friend suggestions query
  - [ ] Recommend based on mutual friends
  - [ ] Recommend based on similar ELO

### 3.2 Chat System
- [ ] Implement send message mutation
  - [ ] Validate recipient is friend
  - [ ] Store message
  - [ ] Send real-time notification
- [ ] Create chat history query
  - [ ] Filter by conversation (two users)
  - [ ] Return paginated messages
  - [ ] Mark messages as read
- [ ] Implement mark as read mutation
  - [ ] Update message read status
- [ ] Create unread count query
  - [ ] Count unread messages per conversation

### 3.3 In-Match Chat
- [ ] Implement match chat mutation
  - [ ] Store message with matchId
  - [ ] Broadcast to all players in match
- [ ] Create match chat query
  - [ ] Return all messages for a match
  - [ ] Real-time subscription for updates

## Phase 4: Analytics & Progress Tracking

### 4.1 User Statistics
- [ ] Create overall stats query
  - [ ] Aggregate total games, wins, losses
  - [ ] Calculate win rate
  - [ ] Return current and peak ELO
- [ ] Create operation-specific stats query
  - [ ] Break down performance by operation type
  - [ ] Return accuracy and speed per operation
- [ ] Create weekly activity query
  - [ ] Count games played per day
  - [ ] Return data for chart visualization
- [ ] Create performance trends query
  - [ ] Track accuracy and speed over time
  - [ ] Return data for line charts

### 4.2 Achievements System
- [ ] Define achievement types and requirements
  - [ ] First win, 10 wins, 50 wins, 100 wins
  - [ ] Win streak: 3, 5, 10 days
  - [ ] Perfect accuracy achievements
  - [ ] Speed milestones
  - [ ] ELO milestones
- [ ] Implement check achievements function
  - [ ] Run after each game/practice
  - [ ] Check if new achievements unlocked
  - [ ] Award achievements and notify user
- [ ] Create achievements query
  - [ ] Return all achievements with unlock status
  - [ ] Include progress for locked achievements

### 4.3 Leaderboard
- [ ] Create global leaderboard query
  - [ ] Sort by ELO rating
  - [ ] Return top 100 with rank
  - [ ] Include user's rank even if outside top 100
- [ ] Create weekly leaderboard query
  - [ ] Filter results from current week
  - [ ] Sort by games won this week
- [ ] Create friends leaderboard query
  - [ ] Filter to user's friends only
  - [ ] Sort by ELO rating

## Phase 5: Monetization & Store

### 5.1 Subscription Management
- [ ] Implement upgrade to premium mutation
  - [ ] Update subscription record
  - [ ] Set expiration date
  - [ ] Unlock premium features
- [ ] Implement cancel subscription mutation
  - [ ] Update subscription status
  - [ ] Maintain access until expiration
- [ ] Create subscription status query
  - [ ] Return current plan details
  - [ ] Check if features are accessible
- [ ] Implement restore purchases mutation
  - [ ] Verify purchase with payment provider
  - [ ] Restore subscription status

### 5.2 Store & Cosmetics
- [ ] Implement purchase theme mutation
  - [ ] Deduct credits or verify premium status
  - [ ] Add theme to owned themes
- [ ] Implement purchase avatar pack mutation
  - [ ] Deduct credits or verify premium status
  - [ ] Add avatars to owned avatars
- [ ] Implement purchase effect pack mutation
  - [ ] Deduct credits or verify premium status
  - [ ] Add effects to owned effects
- [ ] Implement set active theme mutation
  - [ ] Update user's active theme
- [ ] Implement set active avatar mutation
  - [ ] Update user's active avatar
- [ ] Create owned items query
  - [ ] Return all themes, avatars, effects user owns
  - [ ] Include active selections

## Phase 6: Frontend Integration

### 6.1 Authentication Pages
- [ ] Connect sign-up form to registration mutation
  - [ ] Add form validation
  - [ ] Handle errors (username taken, invalid email, etc.)
  - [ ] Redirect to onboarding or dashboard on success
- [ ] Connect sign-in form to login mutation
  - [ ] Add form validation
  - [ ] Handle errors (invalid credentials)
  - [ ] Store session token
  - [ ] Redirect to dashboard on success
- [ ] Implement protected routes
  - [ ] Check session validity before rendering
  - [ ] Redirect to sign-in if not authenticated
- [ ] Add logout functionality
  - [ ] Clear session token
  - [ ] Redirect to landing page

### 6.2 Dashboard
- [ ] Fetch and display user stats
- [ ] Fetch and display daily challenge status
- [ ] Fetch and display recent matches
- [ ] Fetch and display recent achievements
- [ ] Fetch and display leaderboard preview

### 6.3 Practice Mode
- [ ] Generate practice session on start
- [ ] Display sequence animation with timing
- [ ] Handle user input with custom keypad
- [ ] Submit answer and calculate score
- [ ] Display results and update session summary
- [ ] Save session to history

### 6.4 Daily Challenge
- [ ] Fetch today's challenge
- [ ] Check if user already completed
- [ ] Display sequence animation
- [ ] Handle answer submission
- [ ] Show results and rank
- [ ] Display leaderboard

### 6.5 Multiplayer
- [ ] Implement Quick Play matchmaking
  - [ ] Find available room or create new one
  - [ ] Join room and wait for opponent
- [ ] Implement Browse Rooms
  - [ ] Fetch and display active rooms
  - [ ] Join selected room
- [ ] Implement Create Room
  - [ ] Generate room code
  - [ ] Allow room customization
  - [ ] Share room code
- [ ] Implement Join with Code
  - [ ] Validate and join room
- [ ] Implement Room Page
  - [ ] Display players in room
  - [ ] Show room settings
  - [ ] Start match when ready
  - [ ] Enable in-room chat
- [ ] Implement Match Gameplay
  - [ ] Display questions in real-time
  - [ ] Handle answer submission
  - [ ] Show opponent progress
  - [ ] Display results and ELO changes

### 6.6 Friends & Chat
- [ ] Implement friend search
  - [ ] Search by username
  - [ ] Send friend request
- [ ] Display friends list
  - [ ] Show online status
  - [ ] Quick actions (message, challenge, remove)
- [ ] Display pending requests
  - [ ] Accept or reject requests
- [ ] Implement chat interface
  - [ ] Fetch chat history
  - [ ] Send messages
  - [ ] Real-time message updates
  - [ ] Mark as read

### 6.7 Leaderboard
- [ ] Fetch and display global leaderboard
- [ ] Fetch and display weekly leaderboard
- [ ] Fetch and display friends leaderboard
- [ ] Highlight current user's position

### 6.8 Analytics
- [ ] Fetch and display key metrics
- [ ] Render weekly activity chart
- [ ] Render performance trends chart
- [ ] Display operation breakdown

### 6.9 Profile
- [ ] Fetch and display user profile
- [ ] Display quick stats
- [ ] Display performance by operation
- [ ] Display match history
- [ ] Display achievements

### 6.10 Settings
- [ ] Implement account settings updates
  - [ ] Update username
  - [ ] Update email
  - [ ] Change password
- [ ] Implement notification preferences
  - [ ] Toggle notification settings
- [ ] Implement privacy settings
  - [ ] Toggle profile visibility
  - [ ] Toggle online status
- [ ] Implement appearance settings
  - [ ] Theme selection
  - [ ] Apply active theme
- [ ] Implement subscription management
  - [ ] Display current plan
  - [ ] Upgrade to premium
  - [ ] Cancel subscription

### 6.11 Store
- [ ] Fetch available items
- [ ] Display owned items
- [ ] Implement purchase flow
- [ ] Apply purchased themes/avatars

## Phase 7: Real-time Features

### 7.1 WebSocket/Real-time Setup
- [ ] Set up Convex subscriptions for real-time data
- [ ] Implement online status tracking
  - [ ] Update status on connect/disconnect
  - [ ] Display friend online status
- [ ] Implement real-time match updates
  - [ ] Subscribe to match state changes
  - [ ] Update UI when opponent submits answer
- [ ] Implement real-time chat
  - [ ] Subscribe to new messages
  - [ ] Update chat UI instantly
- [ ] Implement real-time notifications
  - [ ] Subscribe to user notifications
  - [ ] Display toast/banner for events

## Phase 8: Polish & Optimization

### 8.1 Error Handling
- [ ] Add error boundaries in React components
- [ ] Display user-friendly error messages
- [ ] Log errors for debugging
- [ ] Handle network failures gracefully

### 8.2 Loading States
- [ ] Add skeleton loaders for data fetching
- [ ] Add loading spinners for mutations
- [ ] Implement optimistic updates where appropriate

### 8.3 Performance Optimization
- [ ] Optimize database queries with proper indices
- [ ] Implement pagination for large lists
- [ ] Add client-side caching for frequently accessed data
- [ ] Lazy load routes and components

### 8.4 Testing
- [ ] Write unit tests for game logic functions
- [ ] Write integration tests for mutations
- [ ] Test authentication flow end-to-end
- [ ] Test multiplayer match flow
- [ ] Test payment/subscription flow

### 8.5 Accessibility
- [ ] Add proper ARIA labels
- [ ] Ensure keyboard navigation works
- [ ] Test with screen readers
- [ ] Add focus indicators

## Phase 9: Deployment & DevOps

### 9.1 Deployment Setup
- [ ] Set up Convex production environment
- [ ] Configure environment variables
- [ ] Set up frontend hosting (Vercel/Netlify)
- [ ] Configure custom domain

### 9.2 Monitoring & Analytics
- [ ] Set up error tracking (Sentry)
- [ ] Set up analytics (Plausible/Google Analytics)
- [ ] Monitor API performance
- [ ] Set up uptime monitoring

### 9.3 Documentation
- [ ] Write API documentation
- [ ] Create user guide
- [ ] Document deployment process
- [ ] Create contributing guidelines

## Phase 10: Future Enhancements

### 10.1 Advanced Features
- [ ] Tournament system
- [ ] Replay system for matches
- [ ] Training mode with hints
- [ ] Customizable practice drills
- [ ] Voice chat in matches
- [ ] Spectator mode

### 10.2 Mobile App
- [ ] Set up React Native project
- [ ] Port UI components
- [ ] Implement native features (haptics, notifications)
- [ ] Submit to App Store and Google Play

---

## Priority Order

**Phase 1-2**: Core backend and game logic (CRITICAL)
**Phase 3**: Social features (HIGH)
**Phase 4**: Analytics (MEDIUM)
**Phase 5**: Monetization (MEDIUM)
**Phase 6**: Frontend integration (CRITICAL)
**Phase 7**: Real-time features (HIGH)
**Phase 8**: Polish (MEDIUM)
**Phase 9**: Deployment (HIGH)
**Phase 10**: Future enhancements (LOW)

---

## Notes

- Start with authentication and basic practice mode to get a working prototype
- Implement multiplayer after practice mode is solid
- Daily challenges can be added after core gameplay is working
- Store and subscriptions can be added last
- Focus on making the core gameplay fun and engaging first

