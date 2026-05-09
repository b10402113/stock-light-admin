"use client";

import { AdminLayout } from "@/components/admin/admin-layout";
import { StatsCard } from "@/components/admin/stats-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import {
  Users,
  TrendingUp,
  Bell,
  AlertCircle,
  CheckCircle,
  Clock,
  Activity,
  Zap,
} from "lucide-react";
import {
  dashboardStats,
  mockNotifications,
  mockStocks,
  mockUsers,
} from "@/lib/mock-data";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";

// Chart data
const notificationChartData = [
  { day: "Mon", sent: 120, failed: 2 },
  { day: "Tue", sent: 145, failed: 5 },
  { day: "Wed", sent: 132, failed: 1 },
  { day: "Thu", sent: 158, failed: 3 },
  { day: "Fri", sent: 142, failed: 4 },
  { day: "Sat", sent: 98, failed: 1 },
  { day: "Sun", sent: 85, failed: 0 },
];

const userGrowthData = [
  { month: "Jan", users: 150 },
  { month: "Feb", users: 168 },
  { month: "Mar", users: 189 },
  { month: "Apr", users: 205 },
  { month: "May", users: 220 },
  { month: "Jun", users: 232 },
];

const chartConfig = {
  sent: {
    label: "Sent",
    color: "var(--chart-1)",
  },
  failed: {
    label: "Failed",
    color: "var(--chart-5)",
  },
  users: {
    label: "Users",
    color: "var(--chart-1)",
  },
};

export default function DashboardPage() {
  const formatTime = (isoString: string) => {
    return new Date(isoString).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <AdminLayout
      title="Dashboard"
      description="Overview of your Stock Light system"
    >
      <div className="space-y-6">
        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Total Users"
            value={dashboardStats.totalUsers.toLocaleString()}
            description={`${dashboardStats.activeUsers} active users`}
            icon={Users}
            trend={{ value: 12.5, isPositive: true }}
          />
          <StatsCard
            title="Active Stocks"
            value={dashboardStats.totalStocks}
            description="Monitored symbols"
            icon={TrendingUp}
            variant="success"
          />
          <StatsCard
            title="Active Subscriptions"
            value={dashboardStats.activeSubscriptions}
            description="Alert configurations"
            icon={Bell}
            trend={{ value: 8.2, isPositive: true }}
          />
          <StatsCard
            title="Notifications Today"
            value={dashboardStats.notificationsSentToday}
            description={`${dashboardStats.notificationsFailedToday} failed`}
            icon={Zap}
            variant={
              dashboardStats.notificationsFailedToday > 5
                ? "warning"
                : "default"
            }
          />
        </div>

        {/* Charts Row */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Notifications Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Notifications This Week</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[280px] w-full">
                <BarChart data={notificationChartData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    className="stroke-muted"
                  />
                  <XAxis
                    dataKey="day"
                    tickLine={false}
                    axisLine={false}
                    className="text-xs"
                  />
                  <YAxis tickLine={false} axisLine={false} className="text-xs" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar
                    dataKey="sent"
                    fill="var(--color-sent)"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="failed"
                    fill="var(--color-failed)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* User Growth Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">User Growth</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[280px] w-full">
                <AreaChart data={userGrowthData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    className="stroke-muted"
                  />
                  <XAxis
                    dataKey="month"
                    tickLine={false}
                    axisLine={false}
                    className="text-xs"
                  />
                  <YAxis tickLine={false} axisLine={false} className="text-xs" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area
                    type="monotone"
                    dataKey="users"
                    stroke="var(--color-users)"
                    fill="var(--color-users)"
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Row */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Recent Notifications */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Recent Notifications</CardTitle>
              <Badge variant="secondary" className="font-normal">
                Last 5
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockNotifications.slice(0, 5).map((notification) => (
                  <div
                    key={notification.id}
                    className="flex items-center gap-4 rounded-lg border bg-card p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted">
                      {notification.sendStatus === "sent" ? (
                        <CheckCircle className="h-5 w-5 text-success" />
                      ) : notification.sendStatus === "failed" ? (
                        <AlertCircle className="h-5 w-5 text-destructive" />
                      ) : (
                        <Clock className="h-5 w-5 text-warning" />
                      )}
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">
                          {notification.userName}
                        </span>
                        <Badge variant="outline" className="text-xs">
                          {notification.stockSymbol}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Triggered at {notification.triggeredValue}
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge
                        variant={
                          notification.sendStatus === "sent"
                            ? "default"
                            : notification.sendStatus === "failed"
                            ? "destructive"
                            : "secondary"
                        }
                        className="capitalize"
                      >
                        {notification.sendStatus}
                      </Badge>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {formatTime(notification.triggeredAt)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* System Health */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">System Health</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Overall Status */}
              <div className="flex items-center gap-3 rounded-lg bg-success/10 p-4">
                <Activity className="h-5 w-5 text-success" />
                <div>
                  <p className="font-medium text-success">All Systems Online</p>
                  <p className="text-xs text-muted-foreground">
                    Last checked: {formatTime(dashboardStats.lastSyncTime)}
                  </p>
                </div>
              </div>

              {/* Metrics */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">API Latency</span>
                    <span className="font-medium">
                      {dashboardStats.apiLatency}ms
                    </span>
                  </div>
                  <Progress value={45} className="h-2" />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Success Rate</span>
                    <span className="font-medium">97.6%</span>
                  </div>
                  <Progress value={97.6} className="h-2" />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Queue Capacity</span>
                    <span className="font-medium">32%</span>
                  </div>
                  <Progress value={32} className="h-2" />
                </div>
              </div>

              {/* Top Stocks */}
              <div className="pt-2">
                <p className="mb-3 text-sm font-medium">Trending Stocks</p>
                <div className="space-y-2">
                  {mockStocks.slice(0, 3).map((stock) => (
                    <div
                      key={stock.id}
                      className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2"
                    >
                      <div>
                        <p className="text-sm font-medium">{stock.symbol}</p>
                        <p className="text-xs text-muted-foreground">
                          {stock.name}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">
                          ${stock.currentPrice}
                        </p>
                        <p
                          className={`text-xs ${
                            stock.priceChangePercent >= 0
                              ? "text-success"
                              : "text-destructive"
                          }`}
                        >
                          {stock.priceChangePercent >= 0 ? "+" : ""}
                          {stock.priceChangePercent}%
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Users */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Recent Users</CardTitle>
            <Badge variant="secondary" className="font-normal">
              {mockUsers.length} total
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {mockUsers.slice(0, 6).map((user) => (
                <div
                  key={user.id}
                  className="flex items-center gap-3 rounded-lg border bg-card p-4"
                >
                  <Avatar>
                    <AvatarImage src={user.pictureUrl} />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {user.displayName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 truncate">
                    <p className="truncate font-medium">{user.displayName}</p>
                    <p className="truncate text-sm text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                  <Badge
                    variant={
                      user.subscriptionStatus === "active"
                        ? "default"
                        : user.subscriptionStatus === "trial"
                        ? "secondary"
                        : "outline"
                    }
                    className="shrink-0 capitalize"
                  >
                    {user.subscriptionStatus}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
