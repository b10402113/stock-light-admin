"use client";

import { useState, useEffect } from "react";
import { AdminLayout } from "@/components/admin/admin-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Activity,
  CheckCircle,
  AlertTriangle,
  XCircle,
  RefreshCw,
  Server,
  Database,
  Wifi,
  Clock,
  Zap,
  MemoryStick,
  HardDrive,
} from "lucide-react";
import { dashboardStats } from "@/lib/mock-data";

interface ServiceStatus {
  name: string;
  status: "healthy" | "warning" | "error";
  latency: number;
  lastCheck: string;
  uptime: number;
}

const initialServices: ServiceStatus[] = [
  {
    name: "FastAPI Backend",
    status: "healthy",
    latency: 12,
    lastCheck: new Date().toISOString(),
    uptime: 99.98,
  },
  {
    name: "PostgreSQL Database",
    status: "healthy",
    latency: 8,
    lastCheck: new Date().toISOString(),
    uptime: 99.99,
  },
  {
    name: "Redis Cache",
    status: "healthy",
    latency: 2,
    lastCheck: new Date().toISOString(),
    uptime: 100,
  },
  {
    name: "Celery Workers",
    status: "healthy",
    latency: 15,
    lastCheck: new Date().toISOString(),
    uptime: 99.95,
  },
  {
    name: "Fugle API",
    status: "warning",
    latency: 145,
    lastCheck: new Date().toISOString(),
    uptime: 99.5,
  },
  {
    name: "LINE Messaging API",
    status: "healthy",
    latency: 85,
    lastCheck: new Date().toISOString(),
    uptime: 99.9,
  },
];

interface SystemMetric {
  name: string;
  value: number;
  max: number;
  unit: string;
  icon: React.ElementType;
}

export default function SystemPage() {
  const [services, setServices] = useState<ServiceStatus[]>(initialServices);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  const metrics: SystemMetric[] = [
    { name: "CPU Usage", value: 32, max: 100, unit: "%", icon: Zap },
    { name: "Memory Usage", value: 4.2, max: 8, unit: "GB", icon: MemoryStick },
    { name: "Disk Usage", value: 45, max: 100, unit: "%", icon: HardDrive },
    { name: "Active Connections", value: 156, max: 500, unit: "", icon: Wifi },
  ];

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setServices(
      services.map((s) => ({
        ...s,
        latency: Math.max(1, s.latency + Math.floor((Math.random() - 0.5) * 20)),
        lastCheck: new Date().toISOString(),
      }))
    );
    setLastRefresh(new Date());
    setIsRefreshing(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "healthy":
        return <CheckCircle className="h-5 w-5 text-success" />;
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-warning" />;
      case "error":
        return <XCircle className="h-5 w-5 text-destructive" />;
      default:
        return <Activity className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "healthy":
        return <Badge className="bg-success text-success-foreground">Healthy</Badge>;
      case "warning":
        return <Badge className="bg-warning text-warning-foreground">Warning</Badge>;
      case "error":
        return <Badge variant="destructive">Error</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const formatTime = (isoString: string) => {
    return new Date(isoString).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const healthyCount = services.filter((s) => s.status === "healthy").length;
  const warningCount = services.filter((s) => s.status === "warning").length;
  const errorCount = services.filter((s) => s.status === "error").length;

  return (
    <AdminLayout
      title="System Health"
      description="Monitor system status and performance metrics"
    >
      <div className="space-y-6">
        {/* Overall Status */}
        <Card
          className={`border-2 ${
            errorCount > 0
              ? "border-destructive bg-destructive/5"
              : warningCount > 0
              ? "border-warning bg-warning/5"
              : "border-success bg-success/5"
          }`}
        >
          <CardContent className="py-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-full ${
                    errorCount > 0
                      ? "bg-destructive/10"
                      : warningCount > 0
                      ? "bg-warning/10"
                      : "bg-success/10"
                  }`}
                >
                  {errorCount > 0 ? (
                    <XCircle className="h-8 w-8 text-destructive" />
                  ) : warningCount > 0 ? (
                    <AlertTriangle className="h-8 w-8 text-warning" />
                  ) : (
                    <CheckCircle className="h-8 w-8 text-success" />
                  )}
                </div>
                <div>
                  <h2 className="text-2xl font-bold">
                    {errorCount > 0
                      ? "System Issues Detected"
                      : warningCount > 0
                      ? "Minor Issues"
                      : "All Systems Operational"}
                  </h2>
                  <p className="text-muted-foreground">
                    {healthyCount} healthy, {warningCount} warning, {errorCount}{" "}
                    error
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Last checked</p>
                  <p className="font-mono text-sm">
                    {formatTime(lastRefresh.toISOString())}
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={handleRefresh}
                  disabled={isRefreshing}
                >
                  <RefreshCw
                    className={`mr-2 h-4 w-4 ${
                      isRefreshing ? "animate-spin" : ""
                    }`}
                  />
                  Refresh
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* System Metrics */}
        <div className="grid gap-4 md:grid-cols-4">
          {metrics.map((metric) => (
            <Card key={metric.name}>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <metric.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">
                      {metric.name}
                    </p>
                    <p className="text-xl font-bold">
                      {metric.value}
                      {metric.unit}
                    </p>
                  </div>
                </div>
                <Progress
                  value={(metric.value / metric.max) * 100}
                  className="mt-4 h-2"
                />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Services Status */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Service Status</CardTitle>
            <div className="flex gap-2">
              <Badge variant="outline" className="gap-1">
                <CheckCircle className="h-3 w-3 text-success" />
                {healthyCount}
              </Badge>
              <Badge variant="outline" className="gap-1">
                <AlertTriangle className="h-3 w-3 text-warning" />
                {warningCount}
              </Badge>
              <Badge variant="outline" className="gap-1">
                <XCircle className="h-3 w-3 text-destructive" />
                {errorCount}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {services.map((service) => (
                <div
                  key={service.name}
                  className="flex items-center justify-between rounded-lg border bg-card p-4"
                >
                  <div className="flex items-center gap-4">
                    {getStatusIcon(service.status)}
                    <div>
                      <p className="font-medium">{service.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Uptime: {service.uptime}%
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-mono text-sm">
                        {service.latency}ms
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatTime(service.lastCheck)}
                      </p>
                    </div>
                    {getStatusBadge(service.status)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* API Stats */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">API Performance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    Average Response Time
                  </span>
                  <span className="font-mono font-semibold">
                    {dashboardStats.apiLatency}ms
                  </span>
                </div>
                <Progress
                  value={(dashboardStats.apiLatency / 200) * 100}
                  className="h-2"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Success Rate</span>
                  <span className="font-mono font-semibold text-success">
                    97.6%
                  </span>
                </div>
                <Progress value={97.6} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    Requests/min (avg)
                  </span>
                  <span className="font-mono font-semibold">1,234</span>
                </div>
                <Progress value={62} className="h-2" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Queue Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    Pending Notifications
                  </span>
                  <span className="font-mono font-semibold">23</span>
                </div>
                <Progress value={23} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    Stock Update Queue
                  </span>
                  <span className="font-mono font-semibold">8</span>
                </div>
                <Progress value={8} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    Worker Utilization
                  </span>
                  <span className="font-mono font-semibold">45%</span>
                </div>
                <Progress value={45} className="h-2" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Events */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent System Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                {
                  time: "14:32:15",
                  event: "Stock price sync completed",
                  type: "info",
                },
                {
                  time: "14:30:00",
                  event: "Celery Beat scheduler triggered price check",
                  type: "info",
                },
                {
                  time: "14:28:45",
                  event: "Fugle API latency spike detected (180ms)",
                  type: "warning",
                },
                {
                  time: "14:25:12",
                  event: "45 notifications sent successfully",
                  type: "success",
                },
                {
                  time: "14:20:00",
                  event: "Database backup completed",
                  type: "success",
                },
              ].map((event, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 rounded-lg bg-muted/50 px-4 py-3"
                >
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="font-mono text-sm text-muted-foreground">
                    {event.time}
                  </span>
                  <span className="flex-1 text-sm">{event.event}</span>
                  <Badge
                    variant={
                      event.type === "success"
                        ? "default"
                        : event.type === "warning"
                        ? "secondary"
                        : "outline"
                    }
                    className="text-xs capitalize"
                  >
                    {event.type}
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
