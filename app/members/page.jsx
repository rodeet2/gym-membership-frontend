"use client"

import { useState } from "react"
import { Search, Filter } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { members } from "@/lib/data/demo-data"

export default function MembersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")

  const filteredMembers = members.filter((member) => {
    const matchesSearch =
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.id.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === "all" || member.membershipStatus === statusFilter

    const matchesType = typeFilter === "all" || member.membershipType === typeFilter

    return matchesSearch && matchesStatus && matchesType
  })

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

  const getTypeColor = (type) => {
    switch (type) {
      case "Premium":
        return "bg-purple-500/10 text-purple-600 dark:text-purple-400"
      case "Standard":
        return "bg-blue-500/10 text-blue-600 dark:text-blue-400"
      case "Basic":
        return "bg-gray-500/10 text-gray-600 dark:text-gray-400"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Members</h1>
        <p className="text-muted-foreground">Manage your gym members</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <CardTitle>All Members ({filteredMembers.length})</CardTitle>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search members..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-[150px]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Expired">Expired</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                </SelectContent>
              </Select>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-full sm:w-[150px]">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Premium">Premium</SelectItem>
                  <SelectItem value="Standard">Standard</SelectItem>
                  <SelectItem value="Basic">Basic</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredMembers.map((member) => (
              <div
                key={member.id}
                className="flex flex-col gap-3 p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="font-semibold text-foreground">{member.name}</span>
                    <Badge variant="outline" className={getStatusColor(member.membershipStatus)}>
                      {member.membershipStatus}
                    </Badge>
                    <Badge variant="outline" className={getTypeColor(member.membershipType)}>
                      {member.membershipType}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {member.id} • {member.email}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">{member.phone}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Total Check-ins</div>
                  <div className="text-2xl font-bold text-foreground">{member.totalCheckIns}</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    Expires: {new Date(member.expiryDate).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
