# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a blockchain-based Trading Card Game (TCG) MVP called "Phygitals Champions" built on BNB Chain. The system implements a "draw cards → collect → trade → compete" gameplay loop with a points/rewards system and leaderboards.

**Tech Stack:**
- **Backend**: Supabase (PostgreSQL + Edge Functions + Auth + Storage)
- **Frontend**: React (planned)
- **Blockchain**: BNB Chain with Solidity smart contracts
- **Wallet/Auth**: Privy SDK
- **Runtime**: Deno (for Edge Functions)

## Key Commands

### Supabase Development
```bash
# Start local Supabase (custom ports configured)
supabase start

# Stop local Supabase
supabase stop

# Database migrations
supabase db reset
supabase db push

# Edge Functions development
cd supabase/functions/pokemon-card-api
deno task dev    # Development with hot reload
deno task serve  # Production serve

# Deploy functions
supabase functions deploy pokemon-card-api
```

### Project Configuration
- **Database Ports**: API (54351), DB (54352), Studio (54353)
- **Environment**: Copy `.env.example` to `.env` and configure Supabase credentials

## Architecture Overview

### Database Schema (PostgreSQL)
The system uses a simplified schema optimized for performance:

**Core Tables:**
- `user_points` - User point balances with wallet addresses
- `user_nft_collection` - NFT ownership with card types (N/R/SR/SSR) and status
- `invitation_codes` - Referral system codes
- `invitation_usages` - Referral usage tracking

**Performance Optimizations:**
- Covering index: `idx_user_points_leaderboard` for 30% performance boost
- High-performance views: `leaderboard_view` instead of complex stored procedures
- Fast ranking function: `get_user_rank_fast()` to avoid full table scans

### Edge Functions Architecture (Controller-Service Pattern)
Located in `supabase/functions/pokemon-card-api/`:

```
├── index.ts              # Main entry point with routing
├── controllers/          # HTTP request handlers
│   ├── pointsController.ts
│   ├── leaderboardController.ts
│   └── referralController.ts
├── services/            # Business logic layer
│   ├── pointsService.ts
│   ├── leaderboardService.ts
│   └── referralService.ts
├── middleware/          # Auth and CORS handling
└── utils/              # Response formatting
```

**Key Design Patterns:**
- **Controller-Service separation**: Controllers handle HTTP, Services handle business logic
- **Dependency injection**: Services injected into Controllers via constructor
- **Unified error handling**: Centralized error responses
- **TypeScript strict mode**: Full type safety enabled

### Points & Rewards System
Environment-driven configuration for flexible reward tuning:

**Gacha Rewards:**
- Base reward: `GACHA_BASE_REWARD` (default: 10)
- Card multipliers: R (1.2x), SR (1.5x), SSR (2.0x)

**Referral System:**
- Registration bonus: `REFERRAL_REGISTRATION_REWARD` (default: 50)
- First gacha bonus: `REFERRAL_FIRST_GACHA_REWARD` (default: 20)
- Commission rate: `REFERRAL_COMMISSION_RATE` (default: 1%)

### API Endpoints
All endpoints require JWT authentication:

**Points System:**
- `GET /points` - Get user points and rank
- `POST /points` - Add points with validation

**Leaderboard:**
- `GET /leaderboard?limit=50&offset=0&includeUserRank=true` - Optimized leaderboard with optional user rank

**Referral System:**
- `GET /invite` - Get/create invitation code
- `POST /invite` - Use invitation code

### Performance Optimizations Applied
1. **Database**: Covering indexes for index-only scans (~30% improvement)
2. **Edge Functions**: Following Supabase's "fat functions" strategy for cold start optimization
3. **Batch APIs**: Combined leaderboard + user rank queries to reduce round trips
4. **View-based queries**: Replacing stored procedures for better Edge Function performance

## Important Implementation Notes

- **Security**: All endpoints require JWT authentication via Supabase Auth
- **Rate Limiting**: API responses limited to max 100 items per request
- **Error Handling**: All failures return structured JSON with error messages
- **CORS**: Properly configured for cross-origin requests
- **Environment Variables**: Never commit secrets; use `.env.example` as template
- **Database Constraints**: Card types restricted to N/R/SR/SSR, NFT status to active/locked/burned

## Documentation Structure
- `docs/technical-requirements.md` - Technical execution document with full business logic
- `docs/points-system.md` - Technical implementation details for points system with 2025 performance optimizations