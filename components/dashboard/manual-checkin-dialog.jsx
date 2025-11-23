"use client"

import { useState } from "react"
import { Search, Check } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { members } from "@/lib/data/demo-data"

export function ManualCheckInDialog({ open, onOpenChange }) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedMember, setSelectedMember] = useState(null)

  const filteredMembers = members.filter(
    (member) =>
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleCheckIn = () => {
    if (selectedMember) {
      // In a real app, this would call an API to record the check-in
      alert(`Check-in recorded for ${selectedMember.name}`)
      onOpenChange(false)
      setSearchQuery("")
      setSelectedMember(null)
    }
  }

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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Manual Check-in</DialogTitle>
          <DialogDescription>Search for a member by name, ID, or email to record a manual check-in</DialogDescription>
        </DialogHeader>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search members..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="flex-1 overflow-y-auto border rounded-lg">
          {filteredMembers.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">No members found</div>
          ) : (
            <div className="divide-y divide-border">
              {filteredMembers.map((member) => (
                <button
                  key={member.id}
                  onClick={() => setSelectedMember(member)}
                  className={`w-full p-4 text-left hover:bg-accent transition-colors flex items-center justify-between ${
                    selectedMember?.id === member.id ? "bg-accent" : ""
                  }`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-foreground">{member.name}</span>
                      <Badge variant="outline" className={getStatusColor(member.membershipStatus)}>
                        {member.membershipStatus}
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {member.id} • {member.email}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">{member.membershipType} Membership</div>
                  </div>
                  {selectedMember?.id === member.id && <Check className="h-5 w-5 text-primary" />}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleCheckIn} disabled={!selectedMember}>
            Check In
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
