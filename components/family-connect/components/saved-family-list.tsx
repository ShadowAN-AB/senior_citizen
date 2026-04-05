import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { SavedFamilyHelper } from "@/components/family-connect/types"

interface SavedFamilyListProps {
  helpers: SavedFamilyHelper[]
  isLoading?: boolean
}

export function SavedFamilyList({ helpers, isLoading = false }: SavedFamilyListProps) {
  return (
    <Card className="mt-6 border-2 border-border bg-card">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-foreground lg:text-2xl">Saved Family Helpers</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <p className="text-muted-foreground">Loading saved family members...</p>
        ) : helpers.length === 0 ? (
          <p className="text-muted-foreground">No family members saved yet. Add one using the form above.</p>
        ) : (
          <div className="space-y-3">
            {helpers.map((helper) => (
              <div key={helper.id} className="rounded-xl border border-border p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-lg font-semibold text-foreground">{helper.helperName}</p>
                  <Badge variant="outline">Saved</Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">Phone: {helper.helperPhone}</p>
                <p className="mt-1 text-sm text-muted-foreground">Password: {helper.passwordMasked}</p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
