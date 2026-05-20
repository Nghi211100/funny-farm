import { CropState, ItemCategory, TradeStatus, ChatChannel } from './types';

export interface RegisterDto {
  email: string;
  password: string;
  displayName: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface GuestLoginDto {
  deviceId: string;
}

export interface RefreshTokenDto {
  refreshToken: string;
}

export interface AuthTokensDto {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface PlantCropDto {
  plotId: string;
  seedItemId: string;
}

export interface WaterPlotDto {
  plotId: string;
}

export interface HarvestPlotDto {
  plotId: string;
}

export interface UnlockPlotDto {
  plotIndex: number;
}

export interface BuyItemDto {
  itemId: string;
  quantity: number;
}

export interface SellItemDto {
  inventoryItemId: string;
  quantity: number;
}

export interface TradeOfferDto {
  targetUserId: string;
  offeredItemIds: string[];
  requestedItemIds: string[];
  offeredCoins?: number;
  requestedCoins?: number;
}

export interface SendChatDto {
  channel: ChatChannel;
  content: string;
  guildId?: string;
  recipientId?: string;
}

export interface VisitFarmDto {
  friendUserId: string;
}

/** Socket event payloads */
export interface FarmUpdateEvent {
  farmId: string;
  plotId: string;
  cropState: CropState;
  growsAt?: string;
}

export interface ChatMessageEvent {
  id: string;
  senderId: string;
  senderName: string;
  channel: ChatChannel;
  content: string;
  createdAt: string;
}

export interface TradeUpdateEvent {
  tradeId: string;
  status: TradeStatus;
}

export interface WorldEventPayload {
  eventId: string;
  title: string;
  description: string;
  startsAt: string;
  endsAt: string;
}

export interface LeaderboardEntryDto {
  rank: number;
  userId: string;
  displayName: string;
  score: number;
}
