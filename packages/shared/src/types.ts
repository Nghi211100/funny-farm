/** Crop plot lifecycle — server-authoritative */
export enum CropState {
  EMPTY = 'EMPTY',
  PLANTED = 'PLANTED',
  GROWING = 'GROWING',
  READY = 'READY',
  HARVESTED = 'HARVESTED',
}

export enum ItemCategory {
  SEED = 'SEED',
  CROP = 'CROP',
  TOOL = 'TOOL',
  FEED = 'FEED',
  ANIMAL = 'ANIMAL',
  DECORATION = 'DECORATION',
  CONSUMABLE = 'CONSUMABLE',
  SPECIAL = 'SPECIAL',
}

export enum TradeStatus {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED',
  COMPLETED = 'COMPLETED',
}

export enum GuildRole {
  LEADER = 'LEADER',
  OFFICER = 'OFFICER',
  MEMBER = 'MEMBER',
}

export enum ChatChannel {
  GLOBAL = 'GLOBAL',
  GUILD = 'GUILD',
  PRIVATE = 'PRIVATE',
  WORLD = 'WORLD',
}

export enum LeaderboardMetric {
  FARM_LEVEL = 'FARM_LEVEL',
  COINS = 'COINS',
  HARVEST_COUNT = 'HARVEST_COUNT',
  GUILD_CONTRIBUTION = 'GUILD_CONTRIBUTION',
}

export interface JwtPayload {
  sub: string;
  email?: string;
  isGuest: boolean;
  sessionId: string;
}

export interface OnlineStatus {
  userId: string;
  displayName: string;
  isOnline: boolean;
  lastSeenAt?: string;
}
