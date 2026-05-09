// Mock data for the admin dashboard
export interface User {
  id: string;
  email: string;
  displayName: string;
  pictureUrl?: string;
  quota: number;
  subscriptionStatus: "active" | "inactive" | "trial";
  createdAt: string;
  updatedAt: string;
  oauthProviders: ("google" | "line")[];
}

export interface Stock {
  id: string;
  symbol: string;
  name: string;
  currentPrice: number;
  priceChange: number;
  priceChangePercent: number;
  calculatedIndicators: {
    rsi?: number;
    kd?: { k: number; d: number };
    macd?: { macd: number; signal: number; histogram: number };
  };
  isActive: boolean;
  updatedAt: string;
}

export interface Subscription {
  id: string;
  userId: string;
  userName: string;
  stockId: string;
  stockSymbol: string;
  indicatorType: "price" | "rsi" | "kd" | "macd";
  operator: ">" | "<" | ">=" | "<=" | "=";
  targetValue: number;
  isTriggered: boolean;
  isActive: boolean;
  cooldownEndAt?: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  userName: string;
  subscriptionId: string;
  stockSymbol: string;
  triggeredValue: number;
  sendStatus: "sent" | "failed" | "pending";
  lineMessageId?: string;
  triggeredAt: string;
}

export interface Plan {
  id: string;
  name: string;
  maxSubscriptions: number;
  monthlyPrice: number;
  activeUsers: number;
}

// Mock Users
export const mockUsers: User[] = [
  {
    id: "usr_001",
    email: "john.doe@example.com",
    displayName: "John Doe",
    pictureUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=john",
    quota: 10,
    subscriptionStatus: "active",
    createdAt: "2024-01-15T08:30:00Z",
    updatedAt: "2024-03-20T14:22:00Z",
    oauthProviders: ["google", "line"],
  },
  {
    id: "usr_002",
    email: "jane.smith@example.com",
    displayName: "Jane Smith",
    pictureUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=jane",
    quota: 5,
    subscriptionStatus: "active",
    createdAt: "2024-02-01T10:15:00Z",
    updatedAt: "2024-03-18T09:45:00Z",
    oauthProviders: ["line"],
  },
  {
    id: "usr_003",
    email: "bob.wilson@example.com",
    displayName: "Bob Wilson",
    quota: 3,
    subscriptionStatus: "trial",
    createdAt: "2024-03-01T16:00:00Z",
    updatedAt: "2024-03-15T11:30:00Z",
    oauthProviders: ["google"],
  },
  {
    id: "usr_004",
    email: "alice.johnson@example.com",
    displayName: "Alice Johnson",
    pictureUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=alice",
    quota: 10,
    subscriptionStatus: "active",
    createdAt: "2024-01-20T12:00:00Z",
    updatedAt: "2024-03-19T16:15:00Z",
    oauthProviders: ["google", "line"],
  },
  {
    id: "usr_005",
    email: "charlie.brown@example.com",
    displayName: "Charlie Brown",
    quota: 0,
    subscriptionStatus: "inactive",
    createdAt: "2024-02-15T09:00:00Z",
    updatedAt: "2024-02-28T10:00:00Z",
    oauthProviders: ["line"],
  },
];

// Mock Stocks
export const mockStocks: Stock[] = [
  {
    id: "stk_001",
    symbol: "2330.TW",
    name: "Taiwan Semiconductor",
    currentPrice: 598.0,
    priceChange: 8.0,
    priceChangePercent: 1.35,
    calculatedIndicators: {
      rsi: 62.5,
      kd: { k: 75.2, d: 68.4 },
      macd: { macd: 12.3, signal: 10.1, histogram: 2.2 },
    },
    isActive: true,
    updatedAt: "2024-03-20T14:30:00Z",
  },
  {
    id: "stk_002",
    symbol: "2317.TW",
    name: "Hon Hai Precision",
    currentPrice: 142.5,
    priceChange: -2.5,
    priceChangePercent: -1.72,
    calculatedIndicators: {
      rsi: 45.8,
      kd: { k: 42.1, d: 48.6 },
      macd: { macd: -1.2, signal: 0.5, histogram: -1.7 },
    },
    isActive: true,
    updatedAt: "2024-03-20T14:30:00Z",
  },
  {
    id: "stk_003",
    symbol: "2454.TW",
    name: "MediaTek",
    currentPrice: 1285.0,
    priceChange: 25.0,
    priceChangePercent: 1.98,
    calculatedIndicators: {
      rsi: 71.2,
      kd: { k: 82.5, d: 76.3 },
      macd: { macd: 28.5, signal: 22.1, histogram: 6.4 },
    },
    isActive: true,
    updatedAt: "2024-03-20T14:30:00Z",
  },
  {
    id: "stk_004",
    symbol: "2412.TW",
    name: "Chunghwa Telecom",
    currentPrice: 124.0,
    priceChange: 0.5,
    priceChangePercent: 0.4,
    calculatedIndicators: {
      rsi: 52.1,
      kd: { k: 55.8, d: 53.2 },
    },
    isActive: true,
    updatedAt: "2024-03-20T14:30:00Z",
  },
  {
    id: "stk_005",
    symbol: "1301.TW",
    name: "Formosa Plastics",
    currentPrice: 78.5,
    priceChange: -1.0,
    priceChangePercent: -1.26,
    calculatedIndicators: {
      rsi: 38.4,
      kd: { k: 32.1, d: 35.8 },
    },
    isActive: false,
    updatedAt: "2024-03-19T14:30:00Z",
  },
];

// Mock Subscriptions
export const mockSubscriptions: Subscription[] = [
  {
    id: "sub_001",
    userId: "usr_001",
    userName: "John Doe",
    stockId: "stk_001",
    stockSymbol: "2330.TW",
    indicatorType: "price",
    operator: ">=",
    targetValue: 600.0,
    isTriggered: false,
    isActive: true,
    createdAt: "2024-03-01T10:00:00Z",
  },
  {
    id: "sub_002",
    userId: "usr_001",
    userName: "John Doe",
    stockId: "stk_001",
    stockSymbol: "2330.TW",
    indicatorType: "rsi",
    operator: ">",
    targetValue: 70,
    isTriggered: false,
    isActive: true,
    createdAt: "2024-03-05T14:30:00Z",
  },
  {
    id: "sub_003",
    userId: "usr_002",
    userName: "Jane Smith",
    stockId: "stk_002",
    stockSymbol: "2317.TW",
    indicatorType: "price",
    operator: "<=",
    targetValue: 140.0,
    isTriggered: false,
    isActive: true,
    cooldownEndAt: "2024-03-21T10:00:00Z",
    createdAt: "2024-03-10T09:15:00Z",
  },
  {
    id: "sub_004",
    userId: "usr_004",
    userName: "Alice Johnson",
    stockId: "stk_003",
    stockSymbol: "2454.TW",
    indicatorType: "macd",
    operator: ">",
    targetValue: 0,
    isTriggered: true,
    isActive: true,
    createdAt: "2024-03-08T16:45:00Z",
  },
  {
    id: "sub_005",
    userId: "usr_003",
    userName: "Bob Wilson",
    stockId: "stk_004",
    stockSymbol: "2412.TW",
    indicatorType: "kd",
    operator: "<",
    targetValue: 20,
    isTriggered: false,
    isActive: false,
    createdAt: "2024-02-28T11:00:00Z",
  },
];

// Mock Notifications
export const mockNotifications: Notification[] = [
  {
    id: "ntf_001",
    userId: "usr_001",
    userName: "John Doe",
    subscriptionId: "sub_001",
    stockSymbol: "2330.TW",
    triggeredValue: 605.0,
    sendStatus: "sent",
    lineMessageId: "msg_abc123",
    triggeredAt: "2024-03-19T10:30:00Z",
  },
  {
    id: "ntf_002",
    userId: "usr_004",
    userName: "Alice Johnson",
    subscriptionId: "sub_004",
    stockSymbol: "2454.TW",
    triggeredValue: 5.2,
    sendStatus: "sent",
    lineMessageId: "msg_def456",
    triggeredAt: "2024-03-18T14:15:00Z",
  },
  {
    id: "ntf_003",
    userId: "usr_002",
    userName: "Jane Smith",
    subscriptionId: "sub_003",
    stockSymbol: "2317.TW",
    triggeredValue: 139.5,
    sendStatus: "failed",
    triggeredAt: "2024-03-17T09:45:00Z",
  },
  {
    id: "ntf_004",
    userId: "usr_001",
    userName: "John Doe",
    subscriptionId: "sub_002",
    stockSymbol: "2330.TW",
    triggeredValue: 72.1,
    sendStatus: "sent",
    lineMessageId: "msg_ghi789",
    triggeredAt: "2024-03-16T11:00:00Z",
  },
  {
    id: "ntf_005",
    userId: "usr_003",
    userName: "Bob Wilson",
    subscriptionId: "sub_005",
    stockSymbol: "2412.TW",
    triggeredValue: 18.5,
    sendStatus: "pending",
    triggeredAt: "2024-03-20T08:30:00Z",
  },
];

// Mock Plans
export const mockPlans: Plan[] = [
  {
    id: "plan_001",
    name: "Free",
    maxSubscriptions: 3,
    monthlyPrice: 0,
    activeUsers: 156,
  },
  {
    id: "plan_002",
    name: "Basic",
    maxSubscriptions: 10,
    monthlyPrice: 99,
    activeUsers: 48,
  },
  {
    id: "plan_003",
    name: "Pro",
    maxSubscriptions: 50,
    monthlyPrice: 299,
    activeUsers: 23,
  },
  {
    id: "plan_004",
    name: "Enterprise",
    maxSubscriptions: -1, // unlimited
    monthlyPrice: 999,
    activeUsers: 5,
  },
];

// Dashboard stats
export const dashboardStats = {
  totalUsers: 232,
  activeUsers: 189,
  totalStocks: 150,
  activeSubscriptions: 456,
  notificationsSentToday: 128,
  notificationsFailedToday: 3,
  systemHealth: "healthy" as const,
  apiLatency: 45, // ms
  lastSyncTime: "2024-03-20T14:30:00Z",
};
