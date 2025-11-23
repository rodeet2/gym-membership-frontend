"use client"

import { useState } from "react"
import { TrendingUp, TrendingDown, Users, CreditCard, Activity } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bar, BarChart, Line, LineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { dailyRevenue, monthlyRevenue, checkInTimes, members, upcomingPayments } from "@/lib/data/demo-data"

export default function AnalyticsPage() {
  const [revenueView, setRevenueView] = useState("monthly")

  const newMembersThisMonth = members.filter((member) => {
    const joinDate = new Date(member.joinDate)
    const now = new Date()
    return joinDate.getMonth() === now.getMonth() && joinDate.getFullYear() === now.getFullYear()
  }).length

  const expiredMembers = members.filter((member) => member.membershipStatus === "Expired").length

  const todayCheckIns = 5 // From demo data
  const monthlyCheckIns = members.reduce((sum, member) => sum + member.totalCheckIns, 0)

  const mostActiveMembers = [...members].sort((a, b) => b.totalCheckIns - a.totalCheckIns).slice(0, 5)

  const leastActiveMembers = [...members]
    .filter((m) => m.membershipStatus === "Active")
    .sort((a, b) => a.totalCheckIns - b.totalCheckIns)
    .slice(0, 5)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
        <p className="text-muted-foreground">Comprehensive insights into your gym performance</p>
      </div>

      {/* Membership Metrics */}
      <div>
        <h2 className="text-xl font-semibold text-foreground mb-4">Membership Metrics</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">New Members This Month</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">+{newMembersThisMonth}</div>
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                Growth in membership
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Cancellations This Month</CardTitle>
              <TrendingDown className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-600 dark:text-red-400">{expiredMembers}</div>
              <p className="text-xs text-muted-foreground mt-1">Expired memberships</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Revenue Analytics */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Revenue Analytics
              </CardTitle>
            </div>
            <Tabs value={revenueView} onValueChange={(v) => setRevenueView(v)}>
              <TabsList>
                <TabsTrigger value="daily">Daily</TabsTrigger>
                <TabsTrigger value="monthly">Monthly</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              amount: {
                label: "Revenue",
                color: "hsl(var(--chart-1))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueView === "daily" ? dailyRevenue : monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                <XAxis dataKey="date" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="amount" fill="var(--color-amount)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>

          <div className="mt-6">
            <h3 className="font-semibold mb-3 text-foreground">Upcoming Payments</h3>
            <div className="space-y-2">
              {upcomingPayments.map((payment) => (
                <div key={payment.id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                  <div>
                    <div className="font-medium text-foreground">{payment.memberName}</div>
                    <div className="text-sm text-muted-foreground">
                      Due: {new Date(payment.dueDate).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-foreground">৳{payment.amount}</div>
                    <div className="text-xs text-yellow-600 dark:text-yellow-400">{payment.status}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Check-in Analytics */}
      <div>
        <h2 className="text-xl font-semibold text-foreground mb-4">Check-in Analytics</h2>
        <div className="grid gap-4 md:grid-cols-2 mb-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Daily Check-ins</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{todayCheckIns}</div>
              <p className="text-xs text-muted-foreground mt-1">Today's activity</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Monthly Check-ins</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{monthlyCheckIns}</div>
              <p className="text-xs text-muted-foreground mt-1">This month</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Check-in Times Throughout the Day</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                count: {
                  label: "Check-ins",
                  color: "hsl(var(--chart-2))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={checkInTimes}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="hour" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line type="monotone" dataKey="count" stroke="var(--color-count)" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Member Activity Insights */}
      <div>
        <h2 className="text-xl font-semibold text-foreground mb-4">Member Activity Insights</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Most Active Members</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mostActiveMembers.map((member, index) => (
                  <div
                    key={member.id}
                    className="flex items-center justify-between p-3 rounded-lg border border-border"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-semibold">
                        {index + 1}
                      </div>
                      <div>
                        <div className="font-medium text-foreground">{member.name}</div>
                        <div className="text-sm text-muted-foreground">{member.membershipType}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-foreground">{member.totalCheckIns}</div>
                      <div className="text-xs text-muted-foreground">check-ins</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Least Active Members</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {leastActiveMembers.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center justify-between p-3 rounded-lg border border-border"
                  >
                    <div>
                      <div className="font-medium text-foreground">{member.name}</div>
                      <div className="text-sm text-muted-foreground">{member.membershipType}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-foreground">{member.totalCheckIns}</div>
                      <div className="text-xs text-muted-foreground">check-ins</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
