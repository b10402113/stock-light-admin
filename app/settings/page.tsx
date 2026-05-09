"use client";

import { useState } from "react";
import { AdminLayout } from "@/components/admin/admin-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Settings,
  Bell,
  Shield,
  Database,
  Key,
  Save,
} from "lucide-react";
import { toast } from "sonner";

export default function SettingsPage() {
  const [isLoading, setIsLoading] = useState(false);

  // General settings
  const [siteName, setSiteName] = useState("Stock Light");
  const [timezone, setTimezone] = useState("Asia/Taipei");
  const [language, setLanguage] = useState("en");

  // Notification settings
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [dailyReport, setDailyReport] = useState(true);
  const [errorAlerts, setErrorAlerts] = useState(true);
  const [notificationCooldown, setNotificationCooldown] = useState("30");

  // API settings
  const [fugleApiKey, setFugleApiKey] = useState("••••••••••••••••");
  const [lineChannelId, setLineChannelId] = useState("••••••••••••••••");
  const [lineChannelSecret, setLineChannelSecret] = useState("••••••••••••••••");

  // System settings
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [debugMode, setDebugMode] = useState(false);
  const [rateLimitEnabled, setRateLimitEnabled] = useState(true);
  const [maxRequestsPerMinute, setMaxRequestsPerMinute] = useState("100");

  const handleSave = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsLoading(false);
    toast.success("Settings saved successfully");
  };

  return (
    <AdminLayout
      title="Settings"
      description="Manage system configuration and preferences"
    >
      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 lg:w-[600px]">
          <TabsTrigger value="general" className="gap-2">
            <Settings className="h-4 w-4" />
            <span className="hidden sm:inline">General</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2">
            <Bell className="h-4 w-4" />
            <span className="hidden sm:inline">Notifications</span>
          </TabsTrigger>
          <TabsTrigger value="api" className="gap-2">
            <Key className="h-4 w-4" />
            <span className="hidden sm:inline">API Keys</span>
          </TabsTrigger>
          <TabsTrigger value="system" className="gap-2">
            <Shield className="h-4 w-4" />
            <span className="hidden sm:inline">System</span>
          </TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle>General Settings</CardTitle>
              <CardDescription>
                Configure basic application settings.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="siteName">Site Name</Label>
                <Input
                  id="siteName"
                  value={siteName}
                  onChange={(e) => setSiteName(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  This name will appear in notifications and emails.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="timezone">Timezone</Label>
                <Select value={timezone} onValueChange={setTimezone}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Asia/Taipei">
                      Asia/Taipei (UTC+8)
                    </SelectItem>
                    <SelectItem value="Asia/Tokyo">Asia/Tokyo (UTC+9)</SelectItem>
                    <SelectItem value="America/New_York">
                      America/New_York (UTC-5)
                    </SelectItem>
                    <SelectItem value="Europe/London">
                      Europe/London (UTC+0)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="language">Language</Label>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="zh-TW">Traditional Chinese</SelectItem>
                    <SelectItem value="ja">Japanese</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <Button onClick={handleSave} disabled={isLoading}>
                <Save className="mr-2 h-4 w-4" />
                {isLoading ? "Saving..." : "Save Changes"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notification Settings */}
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notification Settings</CardTitle>
              <CardDescription>
                Configure how the system sends notifications.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Email Notifications</Label>
                  <p className="text-sm text-muted-foreground">
                    Receive email notifications for important events.
                  </p>
                </div>
                <Switch
                  checked={emailNotifications}
                  onCheckedChange={setEmailNotifications}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Daily Reports</Label>
                  <p className="text-sm text-muted-foreground">
                    Receive a daily summary of system activity.
                  </p>
                </div>
                <Switch checked={dailyReport} onCheckedChange={setDailyReport} />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Error Alerts</Label>
                  <p className="text-sm text-muted-foreground">
                    Get immediate alerts when errors occur.
                  </p>
                </div>
                <Switch checked={errorAlerts} onCheckedChange={setErrorAlerts} />
              </div>

              <Separator />

              <div className="space-y-2">
                <Label htmlFor="cooldown">Notification Cooldown (minutes)</Label>
                <Input
                  id="cooldown"
                  type="number"
                  value={notificationCooldown}
                  onChange={(e) => setNotificationCooldown(e.target.value)}
                  className="w-32"
                />
                <p className="text-xs text-muted-foreground">
                  Minimum time between repeated notifications for the same
                  condition.
                </p>
              </div>

              <Separator />

              <Button onClick={handleSave} disabled={isLoading}>
                <Save className="mr-2 h-4 w-4" />
                {isLoading ? "Saving..." : "Save Changes"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* API Settings */}
        <TabsContent value="api">
          <Card>
            <CardHeader>
              <CardTitle>API Configuration</CardTitle>
              <CardDescription>
                Manage external API keys and credentials.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="rounded-lg border bg-muted/50 p-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Database className="h-4 w-4" />
                  <span>Fugle Market Data API</span>
                </div>
                <div className="mt-3 space-y-2">
                  <Label htmlFor="fugleKey">API Key</Label>
                  <div className="flex gap-2">
                    <Input
                      id="fugleKey"
                      type="password"
                      value={fugleApiKey}
                      onChange={(e) => setFugleApiKey(e.target.value)}
                    />
                    <Button variant="outline">Reveal</Button>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border bg-muted/50 p-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Bell className="h-4 w-4" />
                  <span>LINE Messaging API</span>
                </div>
                <div className="mt-3 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="lineId">Channel ID</Label>
                    <Input
                      id="lineId"
                      type="password"
                      value={lineChannelId}
                      onChange={(e) => setLineChannelId(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lineSecret">Channel Secret</Label>
                    <Input
                      id="lineSecret"
                      type="password"
                      value={lineChannelSecret}
                      onChange={(e) => setLineChannelSecret(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              <Button onClick={handleSave} disabled={isLoading}>
                <Save className="mr-2 h-4 w-4" />
                {isLoading ? "Saving..." : "Save Changes"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* System Settings */}
        <TabsContent value="system">
          <Card>
            <CardHeader>
              <CardTitle>System Settings</CardTitle>
              <CardDescription>
                Advanced system configuration options.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-destructive">Maintenance Mode</Label>
                  <p className="text-sm text-muted-foreground">
                    Disable all user-facing features for maintenance.
                  </p>
                </div>
                <Switch
                  checked={maintenanceMode}
                  onCheckedChange={setMaintenanceMode}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Debug Mode</Label>
                  <p className="text-sm text-muted-foreground">
                    Enable detailed error logging and diagnostics.
                  </p>
                </div>
                <Switch checked={debugMode} onCheckedChange={setDebugMode} />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Rate Limiting</Label>
                  <p className="text-sm text-muted-foreground">
                    Protect the API from excessive requests.
                  </p>
                </div>
                <Switch
                  checked={rateLimitEnabled}
                  onCheckedChange={setRateLimitEnabled}
                />
              </div>

              {rateLimitEnabled && (
                <div className="ml-4 space-y-2">
                  <Label htmlFor="rateLimit">Max Requests per Minute</Label>
                  <Input
                    id="rateLimit"
                    type="number"
                    value={maxRequestsPerMinute}
                    onChange={(e) => setMaxRequestsPerMinute(e.target.value)}
                    className="w-32"
                  />
                </div>
              )}

              <Separator />

              <div className="flex gap-2">
                <Button onClick={handleSave} disabled={isLoading}>
                  <Save className="mr-2 h-4 w-4" />
                  {isLoading ? "Saving..." : "Save Changes"}
                </Button>
                <Button variant="outline" className="text-destructive">
                  Reset to Defaults
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </AdminLayout>
  );
}
