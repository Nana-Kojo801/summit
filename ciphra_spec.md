# Ciphra - Mental Math App Specification

## Overview

**Ciphra** is a mobile-first mental math application designed to blend
competitive gameplay with social interaction. It combines features found
in popular chess apps (friend lists, chat, ELO ratings) with
math-focused mini-games, daily challenges, and offline practice modes.
The UI will be sleek, modern, and enterprise-level, prioritizing clarity
and engagement.

------------------------------------------------------------------------

## Core Features

### 1. User & Social System

-   Authentication handled by **Clerk**.
-   Friend lists: add, remove, accept/reject requests.
-   In-app chat (1-to-1, group, and during matches).
-   Notifications for game invites, achievements, and challenges.

### 2. Gameplay Modes

-   **Offline Practice**:
    -   Customizable timing intervals and number ranges.\
    -   Does not affect ELO rating.\
-   **Online Multiplayer**:
    -   Public or private room creation.\
    -   Matchmaking based on ELO rating.\
    -   Competitive matches that adjust ELO ratings.\
-   **Daily Challenges**:
    -   A unique math challenge refreshed every day.\
    -   Leaderboard for daily scores.\
-   **Competitions**:
    -   Weekly tournaments with rankings.\
    -   Seasonal events.

### 3. Math Mini-Games

-   Quick Addition / Subtraction challenges.
-   Multiplication drills.\
-   Pattern recognition and sequence prediction.\
-   Timed cumulative sum challenges.\
-   Increasing complexity over progression.

### 4. Scoring & Ranking

-   ELO rating system for competitive matches.\
-   Points based on speed, accuracy, and streaks.\
-   Global, friends-only, and event-specific leaderboards.

### 5. Achievements

-   Unlockable achievements for milestones:
    -   High accuracy streaks.\
    -   Reaching certain ELO thresholds.\
    -   Participation in tournaments.\
    -   Completing daily challenges.

------------------------------------------------------------------------

## Monetization

-   **Ads**: Default free version includes ads.\
-   **Remove Ads Option**: One-time purchase to remove ads.\
-   **Monthly Subscription**: Premium tier may include:
    -   Advanced analytics and progress tracking.\
    -   Exclusive mini-games.\
    -   Special cosmetic customizations (themes, avatars).\
    -   Priority in matchmaking.

------------------------------------------------------------------------

## Tech Stack

-   **Frontend**: React + TanStack Router + Tailwind CSS + shadcn
    components + Lucide React + React Icons.\
-   **Backend**: Convex for real-time data and game logic.\
-   **Authentication**: Clerk for secure sign-in.

------------------------------------------------------------------------

## UI & Design Guidelines

-   Mobile-first, responsive, enterprise-level UI.\
-   Distinctive branding around the name **Ciphra**.\
-   Dark and light modes.\
-   Consistent use of modern UI elements (cards, modals, bottom nav).\
-   Gamified visuals with clean, professional polish.

------------------------------------------------------------------------

## Application Pages

### Authentication & User Management

-   **Login / Sign-up Page** (Clerk-powered)\
-   **Onboarding Page** (setup preferences, avatar)\
-   **Profile Page** (user stats, achievements, edit profile)\
-   **Settings Page** (notifications, theme, account)

### Core Gameplay

-   **Home Dashboard** (quick links to modes, daily challenge,
    leaderboard preview)\
-   **Offline Practice Page** (customize intervals, number ranges, start
    practice session)\
-   **Daily Challenge Page** (daily puzzle, results, leaderboard)\
-   **Multiplayer Lobby Page** (public games, join/create room)\
-   **Game Room Page** (live match UI with timer, score, chat)\
-   **Tournament Page** (weekly/seasonal competitions, brackets,
    standings)\
-   **Mini-Game Pages** (separate UI for each math mini-game type)

### Social Features

-   **Friends Page** (friend list, requests, add friend search)\
-   **Chat Page** (direct messages and group chats)\
-   **Notifications Page** (game invites, achievements, events)

### Ranking & Achievements

-   **Leaderboards Page** (global, friends-only, event-based)\
-   **Achievements Page** (view unlocked & locked achievements)\
-   **Progress / Analytics Page** (performance over time, accuracy,
    speed trends)

### Monetization

-   **Subscription Page** (upgrade to premium, manage plan)\
-   **Store Page** (buy cosmetic items, themes, avatars, ad removal)

### Utility

-   **Help / FAQ Page**\
-   **About Page**\
-   **Feedback Page**

------------------------------------------------------------------------

## Future Considerations

-   Localization support for multiple languages.\
-   Enhanced data privacy and security policies.\
-   Expanded mini-games with advanced math puzzles.

------------------------------------------------------------------------

## Summary

**Ciphra** is a modern, competitive, and social-first mental math app
designed to push users' mental agility while fostering friendly rivalry.
With features like offline practice, ELO-based competition,
achievements, and daily challenges, it balances learning and fun while
offering multiple monetization paths.
