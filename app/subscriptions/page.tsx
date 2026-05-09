"use client";

import { useState } from "react";
import { AdminLayout } from "@/components/admin/admin-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  MoreHorizontal,
  Eye,
  Trash2,
  Bell,
  BellOff,
  CheckCircle,
  AlertCircle,
  Clock,
  RefreshCw,
  Send,
} from "lucide-react";
import {
  mockSubscriptions,
  mockNotifications,
  type Subscription,
  type Notification,
} from "@/lib/mock-data";
import { toast } from "sonner";

export default function SubscriptionsPage() {
  const [subscriptions, setSubscriptions] =
    useState<Subscription[]>(mockSubscriptions);
  const [notifications, setNotifications] =
    useState<Notification[]>(mockNotifications);
  const [searchQuery, setSearchQuery] = useState("");
  const [indicatorFilter, setIndicatorFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedSubscription, setSelectedSubscription] =
    useState<Subscription | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const filteredSubscriptions = subscriptions.filter((sub) => {
    const matchesSearch =
      sub.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.stockSymbol.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesIndicator =
      indicatorFilter === "all" || sub.indicatorType === indicatorFilter;
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "active" && sub.isActive) ||
      (statusFilter === "inactive" && !sub.isActive) ||
      (statusFilter === "triggered" && sub.isTriggered);
    return matchesSearch && matchesIndicator && matchesStatus;
  });

  const filteredNotifications = notifications.filter((ntf) =>
    ntf.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ntf.stockSymbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getOperatorLabel = (operator: string) => {
    const labels: Record<string, string> = {
      ">": "Greater than",
      "<": "Less than",
      ">=": "Greater or equal",
      "<=": "Less or equal",
      "=": "Equal to",
    };
    return labels[operator] || operator;
  };

  const handleToggleSubscription = (subId: string) => {
    setSubscriptions(
      subscriptions.map((s) =>
        s.id === subId ? { ...s, isActive: !s.isActive } : s
      )
    );
    const sub = subscriptions.find((s) => s.id === subId);
    if (sub) {
      toast.success(
        `Subscription ${sub.isActive ? "deactivated" : "activated"}`
      );
    }
  };

  const handleDeleteSubscription = () => {
    if (selectedSubscription) {
      setSubscriptions(
        subscriptions.filter((s) => s.id !== selectedSubscription.id)
      );
      toast.success("Subscription has been deleted");
      setIsDeleteDialogOpen(false);
      setSelectedSubscription(null);
    }
  };

  const handleResendNotification = (notificationId: string) => {
    setNotifications(
      notifications.map((n) =>
        n.id === notificationId ? { ...n, sendStatus: "pending" as const } : n
      )
    );
    toast.success("Notification queued for retry");
    // Simulate sending
    setTimeout(() => {
      setNotifications((prev) =>
        prev.map((n) =>
          n.id === notificationId ? { ...n, sendStatus: "sent" as const } : n
        )
      );
      toast.success("Notification sent successfully");
    }, 2000);
  };

  const getIndicatorBadgeVariant = (type: string) => {
    const variants: Record<string, "default" | "secondary" | "outline"> = {
      price: "default",
      rsi: "secondary",
      kd: "outline",
      macd: "outline",
    };
    return variants[type] || "default";
  };

  return (
    <AdminLayout
      title="Subscriptions & Notifications"
      description="Manage alert subscriptions and notification history"
    >
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Bell className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold">
                    {subscriptions.length}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Total Subscriptions
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                  <CheckCircle className="h-5 w-5 text-success" />
                </div>
                <div>
                  <div className="text-2xl font-bold">
                    {subscriptions.filter((s) => s.isActive).length}
                  </div>
                  <p className="text-sm text-muted-foreground">Active</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10">
                  <AlertCircle className="h-5 w-5 text-warning" />
                </div>
                <div>
                  <div className="text-2xl font-bold">
                    {subscriptions.filter((s) => s.isTriggered).length}
                  </div>
                  <p className="text-sm text-muted-foreground">Triggered</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
                  <Send className="h-5 w-5 text-destructive" />
                </div>
                <div>
                  <div className="text-2xl font-bold">
                    {
                      notifications.filter((n) => n.sendStatus === "failed")
                        .length
                    }
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Failed Notifications
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="subscriptions" className="space-y-4">
          <TabsList>
            <TabsTrigger value="subscriptions">Subscriptions</TabsTrigger>
            <TabsTrigger value="notifications">Notification History</TabsTrigger>
          </TabsList>

          {/* Subscriptions Tab */}
          <TabsContent value="subscriptions">
            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="text-lg">All Subscriptions</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Filters */}
                <div className="mb-4 flex flex-col gap-4 sm:flex-row">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Search by user or stock..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                  <Select
                    value={indicatorFilter}
                    onValueChange={setIndicatorFilter}
                  >
                    <SelectTrigger className="w-[150px]">
                      <SelectValue placeholder="Indicator" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="price">Price</SelectItem>
                      <SelectItem value="rsi">RSI</SelectItem>
                      <SelectItem value="kd">KD</SelectItem>
                      <SelectItem value="macd">MACD</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                      <SelectItem value="triggered">Triggered</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Table */}
                <div className="rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow className="hover:bg-transparent">
                        <TableHead className="bg-muted/50">User</TableHead>
                        <TableHead className="bg-muted/50">Stock</TableHead>
                        <TableHead className="bg-muted/50">Condition</TableHead>
                        <TableHead className="bg-muted/50">Status</TableHead>
                        <TableHead className="bg-muted/50">Created</TableHead>
                        <TableHead className="bg-muted/50 text-right">
                          Actions
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredSubscriptions.map((sub) => (
                        <TableRow key={sub.id}>
                          <TableCell className="font-medium">
                            {sub.userName}
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{sub.stockSymbol}</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Badge
                                variant={getIndicatorBadgeVariant(
                                  sub.indicatorType
                                )}
                                className="uppercase text-xs"
                              >
                                {sub.indicatorType}
                              </Badge>
                              <span className="text-sm text-muted-foreground">
                                {sub.operator} {sub.targetValue}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {sub.isTriggered && (
                                <Badge variant="secondary" className="text-xs">
                                  Triggered
                                </Badge>
                              )}
                              <Badge
                                variant={sub.isActive ? "default" : "outline"}
                              >
                                {sub.isActive ? "Active" : "Inactive"}
                              </Badge>
                            </div>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {formatDate(sub.createdAt)}
                          </TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  onClick={() => {
                                    setSelectedSubscription(sub);
                                    setIsViewDialogOpen(true);
                                  }}
                                >
                                  <Eye className="mr-2 h-4 w-4" />
                                  View Details
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onClick={() =>
                                    handleToggleSubscription(sub.id)
                                  }
                                >
                                  {sub.isActive ? (
                                    <>
                                      <BellOff className="mr-2 h-4 w-4" />
                                      Deactivate
                                    </>
                                  ) : (
                                    <>
                                      <Bell className="mr-2 h-4 w-4" />
                                      Activate
                                    </>
                                  )}
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  className="text-destructive"
                                  onClick={() => {
                                    setSelectedSubscription(sub);
                                    setIsDeleteDialogOpen(true);
                                  }}
                                >
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                <div className="mt-4 text-sm text-muted-foreground">
                  Showing {filteredSubscriptions.length} of{" "}
                  {subscriptions.length} subscriptions
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="text-lg">Notification History</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Search */}
                <div className="mb-4">
                  <div className="relative max-w-md">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Search notifications..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>

                {/* Table */}
                <div className="rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow className="hover:bg-transparent">
                        <TableHead className="bg-muted/50">Status</TableHead>
                        <TableHead className="bg-muted/50">User</TableHead>
                        <TableHead className="bg-muted/50">Stock</TableHead>
                        <TableHead className="bg-muted/50">
                          Triggered Value
                        </TableHead>
                        <TableHead className="bg-muted/50">Time</TableHead>
                        <TableHead className="bg-muted/50 text-right">
                          Actions
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredNotifications.map((ntf) => (
                        <TableRow key={ntf.id}>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {ntf.sendStatus === "sent" ? (
                                <CheckCircle className="h-5 w-5 text-success" />
                              ) : ntf.sendStatus === "failed" ? (
                                <AlertCircle className="h-5 w-5 text-destructive" />
                              ) : (
                                <Clock className="h-5 w-5 text-warning" />
                              )}
                              <Badge
                                variant={
                                  ntf.sendStatus === "sent"
                                    ? "default"
                                    : ntf.sendStatus === "failed"
                                    ? "destructive"
                                    : "secondary"
                                }
                                className="capitalize"
                              >
                                {ntf.sendStatus}
                              </Badge>
                            </div>
                          </TableCell>
                          <TableCell className="font-medium">
                            {ntf.userName}
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{ntf.stockSymbol}</Badge>
                          </TableCell>
                          <TableCell className="font-mono">
                            {ntf.triggeredValue}
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {formatDate(ntf.triggeredAt)}
                          </TableCell>
                          <TableCell className="text-right">
                            {ntf.sendStatus === "failed" && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleResendNotification(ntf.id)}
                              >
                                <RefreshCw className="mr-2 h-4 w-4" />
                                Retry
                              </Button>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                <div className="mt-4 text-sm text-muted-foreground">
                  Showing {filteredNotifications.length} of{" "}
                  {notifications.length} notifications
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* View Subscription Dialog */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Subscription Details</DialogTitle>
              <DialogDescription>
                View detailed information about this subscription.
              </DialogDescription>
            </DialogHeader>
            {selectedSubscription && (
              <div className="space-y-4">
                <div className="grid gap-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">User</span>
                    <span className="font-medium">
                      {selectedSubscription.userName}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Stock</span>
                    <Badge variant="outline">
                      {selectedSubscription.stockSymbol}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Indicator</span>
                    <Badge
                      variant={getIndicatorBadgeVariant(
                        selectedSubscription.indicatorType
                      )}
                      className="uppercase"
                    >
                      {selectedSubscription.indicatorType}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Condition</span>
                    <span>
                      {getOperatorLabel(selectedSubscription.operator)}{" "}
                      {selectedSubscription.targetValue}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Status</span>
                    <Badge
                      variant={
                        selectedSubscription.isActive ? "default" : "secondary"
                      }
                    >
                      {selectedSubscription.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Triggered</span>
                    <span>
                      {selectedSubscription.isTriggered ? "Yes" : "No"}
                    </span>
                  </div>
                  {selectedSubscription.cooldownEndAt && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Cooldown Until</span>
                      <span>
                        {formatDate(selectedSubscription.cooldownEndAt)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Created</span>
                    <span>{formatDate(selectedSubscription.createdAt)}</span>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Delete Subscription</DialogTitle>
              <DialogDescription>
                Are you sure you want to delete this subscription? This action
                cannot be undone.
              </DialogDescription>
            </DialogHeader>
            {selectedSubscription && (
              <div className="rounded-lg border bg-muted/50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">
                      {selectedSubscription.userName}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {selectedSubscription.stockSymbol} -{" "}
                      {selectedSubscription.indicatorType.toUpperCase()}{" "}
                      {selectedSubscription.operator}{" "}
                      {selectedSubscription.targetValue}
                    </p>
                  </div>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsDeleteDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button variant="destructive" onClick={handleDeleteSubscription}>
                Delete Subscription
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
