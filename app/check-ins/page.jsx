"use client"

import { useState } from "react"
import { Calendar, Clock, UserPlus } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { todayCheckIns } from "@/lib/data/demo-data"
import { ManualCheckInDialog } from "@/components/dashboard/manual-checkin-dialog"

export default function CheckInsPage() {
  const [checkInDialogOpen, setCheckInDialogOpen] = useState(false)

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-500/10 text-green-600 dark:text-green-400"
      case "Expired":
        return "bg-red-500/10 text-red-600 dark:text-red-400"
      case "Pending":
        return "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const formatTime = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Check-ins</h1>
          <p className="text-muted-foreground">Track member check-ins and activity</p>
        </div>
        <Button onClick={() => setCheckInDialogOpen(true)} className="gap-2">
          <UserPlus className="h-4 w-4" />
          Manual Check-in
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Check-ins</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{todayCheckIns.length}</div>
            <p className="text-xs text-muted-foreground mt-1">{formatDate(todayCheckIns[0].checkInTime)}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Peak Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">8-9 AM</div>
            <p className="text-xs text-muted-foreground mt-1">Most active hour</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Daily</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">142</div>
            <p className="text-xs text-muted-foreground mt-1">This month average</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Today's Check-ins</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {todayCheckIns.map((checkIn) => (
              <div
                key={checkIn.id}
                className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-foreground">{checkIn.memberName}</span>
                    <Badge variant="outline" className={getStatusColor(checkIn.membershipStatus)}>
                      {checkIn.membershipStatus}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground flex items-center gap-2">
                    <Clock className="h-3 w-3" />
                    {formatTime(checkIn.checkInTime)}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">{checkIn.branch}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <ManualCheckInDialog open={checkInDialogOpen} onOpenChange={setCheckInDialogOpen} />
    </div>
  )
}
