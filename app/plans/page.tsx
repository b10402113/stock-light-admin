"use client";

import { useState } from "react";
import { AdminLayout } from "@/components/admin/admin-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Plus,
  Edit,
  Trash2,
  CreditCard,
  Users,
  TrendingUp,
  DollarSign,
  Check,
  Infinity,
} from "lucide-react";
import { mockPlans, mockUsers, type Plan } from "@/lib/mock-data";
import { toast } from "sonner";

export default function PlansPage() {
  const [plans, setPlans] = useState<Plan[]>(mockPlans);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newPlan, setNewPlan] = useState<Partial<Plan>>({
    name: "",
    maxSubscriptions: 10,
    monthlyPrice: 0,
  });

  const totalUsers = plans.reduce((sum, p) => sum + p.activeUsers, 0);
  const totalRevenue = plans.reduce(
    (sum, p) => sum + p.activeUsers * p.monthlyPrice,
    0
  );

  const handleAddPlan = () => {
    if (!newPlan.name) {
      toast.error("Please enter a plan name");
      return;
    }
    const plan: Plan = {
      id: `plan_${Date.now()}`,
      name: newPlan.name,
      maxSubscriptions: newPlan.maxSubscriptions || 10,
      monthlyPrice: newPlan.monthlyPrice || 0,
      activeUsers: 0,
    };
    setPlans([...plans, plan]);
    toast.success(`Plan "${plan.name}" has been created`);
    setIsAddDialogOpen(false);
    setNewPlan({ name: "", maxSubscriptions: 10, monthlyPrice: 0 });
  };

  const handleUpdatePlan = () => {
    if (selectedPlan) {
      setPlans(plans.map((p) => (p.id === selectedPlan.id ? selectedPlan : p)));
      toast.success(`Plan "${selectedPlan.name}" has been updated`);
      setIsEditDialogOpen(false);
      setSelectedPlan(null);
    }
  };

  const handleDeletePlan = () => {
    if (selectedPlan) {
      if (selectedPlan.activeUsers > 0) {
        toast.error("Cannot delete a plan with active users");
        return;
      }
      setPlans(plans.filter((p) => p.id !== selectedPlan.id));
      toast.success(`Plan "${selectedPlan.name}" has been deleted`);
      setIsDeleteDialogOpen(false);
      setSelectedPlan(null);
    }
  };

  const getPlanColor = (planName: string) => {
    const colors: Record<string, string> = {
      Free: "bg-muted",
      Basic: "bg-chart-2/20 border-chart-2",
      Pro: "bg-chart-1/20 border-chart-1",
      Enterprise: "bg-accent/20 border-accent",
    };
    return colors[planName] || "bg-muted";
  };

  const getPlanAccent = (planName: string) => {
    const colors: Record<string, string> = {
      Free: "text-muted-foreground",
      Basic: "text-chart-2",
      Pro: "text-chart-1",
      Enterprise: "text-accent",
    };
    return colors[planName] || "text-muted-foreground";
  };

  return (
    <AdminLayout
      title="Plans"
      description="Manage subscription plans and pricing"
    >
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <CreditCard className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{plans.length}</div>
                  <p className="text-sm text-muted-foreground">Total Plans</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                  <Users className="h-5 w-5 text-success" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{totalUsers}</div>
                  <p className="text-sm text-muted-foreground">
                    Total Subscribers
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-1/10">
                  <DollarSign className="h-5 w-5 text-chart-1" />
                </div>
                <div>
                  <div className="text-2xl font-bold">
                    ${totalRevenue.toLocaleString()}
                  </div>
                  <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-4/10">
                  <TrendingUp className="h-5 w-5 text-chart-4" />
                </div>
                <div>
                  <div className="text-2xl font-bold">
                    ${totalUsers > 0 ? (totalRevenue / totalUsers).toFixed(0) : 0}
                  </div>
                  <p className="text-sm text-muted-foreground">ARPU</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Plans Grid */}
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Subscription Plans</h2>
          <Button onClick={() => setIsAddDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Plan
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className={`relative overflow-hidden border-2 ${getPlanColor(
                plan.name
              )}`}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="text-xs">
                    {plan.name}
                  </Badge>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => {
                        setSelectedPlan(plan);
                        setIsEditDialogOpen(true);
                      }}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      onClick={() => {
                        setSelectedPlan(plan);
                        setIsDeleteDialogOpen(true);
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Price */}
                <div className="text-center">
                  <div className="flex items-baseline justify-center gap-1">
                    <span className={`text-4xl font-bold ${getPlanAccent(plan.name)}`}>
                      ${plan.monthlyPrice}
                    </span>
                    <span className="text-sm text-muted-foreground">/mo</span>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-2 pt-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Check className={`h-4 w-4 ${getPlanAccent(plan.name)}`} />
                    <span>
                      {plan.maxSubscriptions === -1 ? (
                        <span className="flex items-center gap-1">
                          <Infinity className="h-4 w-4" /> Unlimited alerts
                        </span>
                      ) : (
                        `${plan.maxSubscriptions} alerts`
                      )}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check className={`h-4 w-4 ${getPlanAccent(plan.name)}`} />
                    <span>LINE notifications</span>
                  </div>
                  {plan.monthlyPrice > 0 && (
                    <div className="flex items-center gap-2 text-sm">
                      <Check className={`h-4 w-4 ${getPlanAccent(plan.name)}`} />
                      <span>Priority support</span>
                    </div>
                  )}
                  {plan.name === "Enterprise" && (
                    <div className="flex items-center gap-2 text-sm">
                      <Check className={`h-4 w-4 ${getPlanAccent(plan.name)}`} />
                      <span>Custom integrations</span>
                    </div>
                  )}
                </div>

                {/* Users */}
                <div className="space-y-2 pt-4 border-t">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Active Users</span>
                    <span className="font-semibold">{plan.activeUsers}</span>
                  </div>
                  <Progress
                    value={(plan.activeUsers / totalUsers) * 100}
                    className="h-2"
                  />
                  <p className="text-xs text-muted-foreground text-center">
                    {((plan.activeUsers / totalUsers) * 100).toFixed(1)}% of
                    total users
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Revenue Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Revenue Breakdown by Plan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {plans
                .filter((p) => p.monthlyPrice > 0)
                .map((plan) => {
                  const revenue = plan.activeUsers * plan.monthlyPrice;
                  const percentage =
                    totalRevenue > 0 ? (revenue / totalRevenue) * 100 : 0;
                  return (
                    <div key={plan.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary">{plan.name}</Badge>
                          <span className="text-sm text-muted-foreground">
                            {plan.activeUsers} users x ${plan.monthlyPrice}
                          </span>
                        </div>
                        <span className="font-semibold">
                          ${revenue.toLocaleString()}/mo
                        </span>
                      </div>
                      <Progress value={percentage} className="h-2" />
                    </div>
                  );
                })}
              {plans.filter((p) => p.monthlyPrice > 0).length === 0 && (
                <p className="text-center text-muted-foreground py-8">
                  No paid plans configured yet
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Add Plan Dialog */}
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Plan</DialogTitle>
              <DialogDescription>
                Create a new subscription plan for your users.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Plan Name</Label>
                <Input
                  id="name"
                  placeholder="e.g., Premium"
                  value={newPlan.name}
                  onChange={(e) =>
                    setNewPlan({ ...newPlan, name: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="maxSubscriptions">Max Subscriptions</Label>
                <Input
                  id="maxSubscriptions"
                  type="number"
                  placeholder="-1 for unlimited"
                  value={newPlan.maxSubscriptions}
                  onChange={(e) =>
                    setNewPlan({
                      ...newPlan,
                      maxSubscriptions: parseInt(e.target.value),
                    })
                  }
                />
                <p className="text-xs text-muted-foreground">
                  Use -1 for unlimited subscriptions
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="monthlyPrice">Monthly Price ($)</Label>
                <Input
                  id="monthlyPrice"
                  type="number"
                  placeholder="0"
                  value={newPlan.monthlyPrice}
                  onChange={(e) =>
                    setNewPlan({
                      ...newPlan,
                      monthlyPrice: parseFloat(e.target.value),
                    })
                  }
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsAddDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button onClick={handleAddPlan}>Create Plan</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Plan Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Edit Plan</DialogTitle>
              <DialogDescription>
                Update the plan configuration.
              </DialogDescription>
            </DialogHeader>
            {selectedPlan && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-name">Plan Name</Label>
                  <Input
                    id="edit-name"
                    value={selectedPlan.name}
                    onChange={(e) =>
                      setSelectedPlan({ ...selectedPlan, name: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-maxSubscriptions">
                    Max Subscriptions
                  </Label>
                  <Input
                    id="edit-maxSubscriptions"
                    type="number"
                    value={selectedPlan.maxSubscriptions}
                    onChange={(e) =>
                      setSelectedPlan({
                        ...selectedPlan,
                        maxSubscriptions: parseInt(e.target.value),
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-monthlyPrice">Monthly Price ($)</Label>
                  <Input
                    id="edit-monthlyPrice"
                    type="number"
                    value={selectedPlan.monthlyPrice}
                    onChange={(e) =>
                      setSelectedPlan({
                        ...selectedPlan,
                        monthlyPrice: parseFloat(e.target.value),
                      })
                    }
                  />
                </div>
              </div>
            )}
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsEditDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button onClick={handleUpdatePlan}>Save Changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Delete Plan</DialogTitle>
              <DialogDescription>
                Are you sure you want to delete this plan?
                {selectedPlan && selectedPlan.activeUsers > 0 && (
                  <span className="mt-2 block text-destructive">
                    This plan has {selectedPlan.activeUsers} active users and
                    cannot be deleted.
                  </span>
                )}
              </DialogDescription>
            </DialogHeader>
            {selectedPlan && (
              <div className="rounded-lg border bg-muted/50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{selectedPlan.name}</p>
                    <p className="text-sm text-muted-foreground">
                      ${selectedPlan.monthlyPrice}/mo -{" "}
                      {selectedPlan.maxSubscriptions === -1
                        ? "Unlimited"
                        : selectedPlan.maxSubscriptions}{" "}
                      alerts
                    </p>
                  </div>
                  <Badge variant="secondary">
                    {selectedPlan.activeUsers} users
                  </Badge>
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
              <Button
                variant="destructive"
                onClick={handleDeletePlan}
                disabled={selectedPlan ? selectedPlan.activeUsers > 0 : false}
              >
                Delete Plan
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
