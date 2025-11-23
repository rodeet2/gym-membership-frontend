"use client"

import { useState } from "react"
import { UserPlus, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { todayCheckIns } from "@/lib/data/demo-data"
import { ManualCheckInDialog } from "@/components/dashboard/manual-checkin-dialog"

export default function HomePage() {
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your gym overview</p>
        </div>
        <Button onClick={() => setCheckInDialogOpen(true)} className="gap-2">
          <UserPlus className="h-4 w-4" />
          Manual Check-in
        </Button>
      </div>

      <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle className="text-2xl">Today's Total Check-ins</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-5xl font-bold text-primary">{todayCheckIns.length}</div>
          <p className="text-sm text-muted-foreground mt-2">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Recent Check-ins
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {todayCheckIns.map((checkIn) => (
              <div
                key={checkIn.id}
                className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors"
              >
                <div className="flex-1">
                  <div className="font-medium text-foreground">{checkIn.memberName}</div>
                  <div className="text-sm text-muted-foreground">{formatTime(checkIn.checkInTime)}</div>
                </div>
                <Badge variant="outline" className={getStatusColor(checkIn.membershipStatus)}>
                  {checkIn.membershipStatus}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <ManualCheckInDialog open={checkInDialogOpen} onOpenChange={setCheckInDialogOpen} />
    </div>
  )
}
