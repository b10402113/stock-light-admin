"use client";

import { useState } from "react";
import { AdminLayout } from "@/components/admin/admin-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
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
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Search,
  MoreHorizontal,
  Plus,
  Eye,
  Edit,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  Activity,
  BarChart3,
} from "lucide-react";
import { mockStocks, type Stock } from "@/lib/mock-data";
import { toast } from "sonner";

export default function StocksPage() {
  const [stocks, setStocks] = useState<Stock[]>(mockStocks);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const filteredStocks = stocks.filter((stock) => {
    const matchesSearch =
      stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stock.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "active" && stock.isActive) ||
      (statusFilter === "inactive" && !stock.isActive);
    return matchesSearch && matchesStatus;
  });

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleToggleActive = (stockId: string) => {
    setStocks(
      stocks.map((s) =>
        s.id === stockId ? { ...s, isActive: !s.isActive } : s
      )
    );
    const stock = stocks.find((s) => s.id === stockId);
    if (stock) {
      toast.success(
        `${stock.symbol} is now ${stock.isActive ? "inactive" : "active"}`
      );
    }
  };

  const handleRefreshPrices = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setStocks(
      stocks.map((s) => ({
        ...s,
        currentPrice: s.currentPrice * (1 + (Math.random() - 0.5) * 0.02),
        priceChange: (Math.random() - 0.5) * 10,
        priceChangePercent: (Math.random() - 0.5) * 4,
        updatedAt: new Date().toISOString(),
      }))
    );
    setIsRefreshing(false);
    toast.success("Stock prices have been refreshed");
  };

  const getRSIColor = (rsi: number | undefined) => {
    if (!rsi) return "text-muted-foreground";
    if (rsi >= 70) return "text-destructive";
    if (rsi <= 30) return "text-success";
    return "text-foreground";
  };

  return (
    <AdminLayout
      title="Stocks"
      description="Manage monitored stocks and technical indicators"
    >
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <BarChart3 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{stocks.length}</div>
                  <p className="text-sm text-muted-foreground">Total Stocks</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                  <Activity className="h-5 w-5 text-success" />
                </div>
                <div>
                  <div className="text-2xl font-bold">
                    {stocks.filter((s) => s.isActive).length}
                  </div>
                  <p className="text-sm text-muted-foreground">Active</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                  <TrendingUp className="h-5 w-5 text-success" />
                </div>
                <div>
                  <div className="text-2xl font-bold">
                    {stocks.filter((s) => s.priceChangePercent > 0).length}
                  </div>
                  <p className="text-sm text-muted-foreground">Gainers</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
                  <TrendingDown className="h-5 w-5 text-destructive" />
                </div>
                <div>
                  <div className="text-2xl font-bold">
                    {stocks.filter((s) => s.priceChangePercent < 0).length}
                  </div>
                  <p className="text-sm text-muted-foreground">Losers</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stocks Table */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <CardTitle className="text-lg">All Stocks</CardTitle>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefreshPrices}
                disabled={isRefreshing}
              >
                <RefreshCw
                  className={`mr-2 h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
                />
                Refresh Prices
              </Button>
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Add Stock
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Filters */}
            <div className="mb-4 flex flex-col gap-4 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search stocks by symbol or name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Stocks</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Table */}
            <div className="rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="bg-muted/50">Symbol</TableHead>
                    <TableHead className="bg-muted/50">Price</TableHead>
                    <TableHead className="bg-muted/50">Change</TableHead>
                    <TableHead className="bg-muted/50">RSI</TableHead>
                    <TableHead className="bg-muted/50">KD</TableHead>
                    <TableHead className="bg-muted/50">Status</TableHead>
                    <TableHead className="bg-muted/50">Updated</TableHead>
                    <TableHead className="bg-muted/50 text-right">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStocks.map((stock) => (
                    <TableRow key={stock.id}>
                      <TableCell>
                        <div>
                          <p className="font-semibold">{stock.symbol}</p>
                          <p className="text-sm text-muted-foreground">
                            {stock.name}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="font-mono font-semibold">
                          ${stock.currentPrice.toFixed(2)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div
                          className={`flex items-center gap-1 ${
                            stock.priceChangePercent >= 0
                              ? "text-success"
                              : "text-destructive"
                          }`}
                        >
                          {stock.priceChangePercent >= 0 ? (
                            <TrendingUp className="h-4 w-4" />
                          ) : (
                            <TrendingDown className="h-4 w-4" />
                          )}
                          <span className="font-mono text-sm">
                            {stock.priceChangePercent >= 0 ? "+" : ""}
                            {stock.priceChangePercent.toFixed(2)}%
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span
                          className={`font-mono text-sm ${getRSIColor(
                            stock.calculatedIndicators.rsi
                          )}`}
                        >
                          {stock.calculatedIndicators.rsi?.toFixed(1) ?? "-"}
                        </span>
                      </TableCell>
                      <TableCell>
                        {stock.calculatedIndicators.kd ? (
                          <div className="text-sm">
                            <span className="font-mono">
                              K:{stock.calculatedIndicators.kd.k.toFixed(1)}
                            </span>
                            <span className="mx-1 text-muted-foreground">/</span>
                            <span className="font-mono">
                              D:{stock.calculatedIndicators.kd.d.toFixed(1)}
                            </span>
                          </div>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={stock.isActive}
                            onCheckedChange={() => handleToggleActive(stock.id)}
                          />
                          <Badge
                            variant={stock.isActive ? "default" : "secondary"}
                          >
                            {stock.isActive ? "Active" : "Inactive"}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {formatDate(stock.updatedAt)}
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Actions</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              onClick={() => {
                                setSelectedStock(stock);
                                setIsViewDialogOpen(true);
                              }}
                            >
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit Stock
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <RefreshCw className="mr-2 h-4 w-4" />
                              Refresh Data
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Pagination info */}
            <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
              <span>
                Showing {filteredStocks.length} of {stocks.length} stocks
              </span>
            </div>
          </CardContent>
        </Card>

        {/* View Stock Dialog */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Stock Details</DialogTitle>
              <DialogDescription>
                View detailed information and indicators for this stock.
              </DialogDescription>
            </DialogHeader>
            {selectedStock && (
              <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold">{selectedStock.symbol}</h3>
                    <p className="text-muted-foreground">{selectedStock.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold">
                      ${selectedStock.currentPrice.toFixed(2)}
                    </p>
                    <p
                      className={`text-sm ${
                        selectedStock.priceChangePercent >= 0
                          ? "text-success"
                          : "text-destructive"
                      }`}
                    >
                      {selectedStock.priceChangePercent >= 0 ? "+" : ""}
                      {selectedStock.priceChange.toFixed(2)} (
                      {selectedStock.priceChangePercent.toFixed(2)}%)
                    </p>
                  </div>
                </div>

                {/* Technical Indicators */}
                <div className="space-y-4">
                  <h4 className="font-semibold">Technical Indicators</h4>

                  {/* RSI */}
                  {selectedStock.calculatedIndicators.rsi !== undefined && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">RSI (14)</span>
                        <span
                          className={`font-mono font-semibold ${getRSIColor(
                            selectedStock.calculatedIndicators.rsi
                          )}`}
                        >
                          {selectedStock.calculatedIndicators.rsi.toFixed(1)}
                        </span>
                      </div>
                      <Progress
                        value={selectedStock.calculatedIndicators.rsi}
                        className="h-2"
                      />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Oversold (30)</span>
                        <span>Overbought (70)</span>
                      </div>
                    </div>
                  )}

                  {/* KD */}
                  {selectedStock.calculatedIndicators.kd && (
                    <div className="grid grid-cols-2 gap-4 rounded-lg border bg-muted/30 p-4">
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground">K Value</p>
                        <p className="text-xl font-bold">
                          {selectedStock.calculatedIndicators.kd.k.toFixed(1)}
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground">D Value</p>
                        <p className="text-xl font-bold">
                          {selectedStock.calculatedIndicators.kd.d.toFixed(1)}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* MACD */}
                  {selectedStock.calculatedIndicators.macd && (
                    <div className="grid grid-cols-3 gap-3 rounded-lg border bg-muted/30 p-4">
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">MACD</p>
                        <p className="font-mono text-sm font-semibold">
                          {selectedStock.calculatedIndicators.macd.macd.toFixed(
                            2
                          )}
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Signal</p>
                        <p className="font-mono text-sm font-semibold">
                          {selectedStock.calculatedIndicators.macd.signal.toFixed(
                            2
                          )}
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">
                          Histogram
                        </p>
                        <p
                          className={`font-mono text-sm font-semibold ${
                            selectedStock.calculatedIndicators.macd.histogram >=
                            0
                              ? "text-success"
                              : "text-destructive"
                          }`}
                        >
                          {selectedStock.calculatedIndicators.macd.histogram.toFixed(
                            2
                          )}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Status */}
                <div className="flex items-center justify-between rounded-lg border p-4">
                  <div>
                    <p className="font-medium">Monitoring Status</p>
                    <p className="text-sm text-muted-foreground">
                      Last updated: {formatDate(selectedStock.updatedAt)}
                    </p>
                  </div>
                  <Badge
                    variant={selectedStock.isActive ? "default" : "secondary"}
                    className="text-sm"
                  >
                    {selectedStock.isActive ? "Active" : "Inactive"}
                  </Badge>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
