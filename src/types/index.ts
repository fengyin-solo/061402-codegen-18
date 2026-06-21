// 全局类型定义

export interface User {
  id: number;
  username: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
  status: 'active' | 'inactive' | 'pending';
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: number;
  userId: number;
  orderNumber: string;
  totalAmount: number;
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: number;
  productId: number;
  quantity: number;
  price: number;
  productName: string;
}

export interface PaginationParams {
  page: number;
  pageSize: number;
  keyword?: string;
  status?: string;
}

export interface PaginationResult<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
}

export interface DashboardStats {
  totalUsers: number;
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  recentOrders: Order[];
  topProducts: Product[];
}

export type ArchiveCategory = 'terrain' | 'event' | 'creature';
export type RarityLevel = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
export type TerrainType = 'forest' | 'mountain' | 'ocean' | 'camp' | 'beach' | 'cave' | 'river' | 'plain';

export interface ArchiveEntry {
  id: string;
  category: ArchiveCategory;
  name: string;
  icon: string;
  description: string;
  rarity: RarityLevel;
  discovered: boolean;
  discoveredAt?: string;
  discoveryCount: number;
  tags: string[];
  metadata: Record<string, any>;
}

export interface TerrainArchive extends ArchiveEntry {
  category: 'terrain';
  terrainType: TerrainType;
  resources: string[];
  dangerLevel: number;
  recommendedActions: string[];
}

export interface EventArchive extends ArchiveEntry {
  category: 'event';
  eventType: 'resource' | 'danger' | 'treasure' | 'encounter' | 'weather';
  rewards: Record<string, number>;
  risks: Record<string, number>;
  probability: number;
}

export interface CreatureArchive extends ArchiveEntry {
  category: 'creature';
  creatureType: 'animal' | 'monster' | 'insect' | 'fish' | 'bird';
  hostile: boolean;
  drops: string[];
  habitat: TerrainType[];
}

export interface TaskRecommendation {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  reason: string;
  requiredResources?: Record<string, number>;
  expectedRewards?: Record<string, number>;
  relatedArchiveIds: string[];
}

export interface MapHint {
  cellIndex: number;
  terrainType: TerrainType;
  hints: string[];
  dangerWarning?: string;
  resourceTip?: string;
  recommendedAction?: string;
}

export interface ActionSuggestion {
  id: string;
  action: string;
  actionName: string;
  urgency: 'immediate' | 'soon' | 'optional';
  reason: string;
  expectedBenefit: string;
  riskLevel: 'safe' | 'low' | 'medium' | 'high';
  relatedArchiveIds: string[];
}