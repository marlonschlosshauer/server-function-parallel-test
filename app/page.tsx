import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HomePage() {
  return (
    <div className="container mx-auto p-6">
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <h1 className="text-4xl font-bold">Server Actions Demo App</h1>
        <p className="text-lg text-muted-foreground">Experience Next.js server actions with simulated loading delays</p>

        <Card>
          <CardHeader>
            <CardTitle>Demo Features</CardTitle>
            <CardDescription>What you'll see on the demo page</CardDescription>
          </CardHeader>
          <CardContent className="text-left space-y-2">
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>
                <strong>getUserData()</strong> - Loads fake user profile information
              </li>
              <li>
                <strong>getNotifications()</strong> - Fetches random notifications
              </li>
              <li>
                <strong>getAnalytics()</strong> - Generates site analytics data
              </li>
              <li>
                <strong>getRecentActivity()</strong> - Shows recent system events
              </li>
              <li>
                <strong>getSystemStatus()</strong> - Displays service health status
              </li>
            </ul>
            <p className="text-xs text-muted-foreground mt-4">
              Each server action takes exactly 3 seconds to complete, but they run in parallel using Promise.all()
            </p>
          </CardContent>
        </Card>

        <Button asChild size="lg">
          <Link href="/demo">View Demo Page</Link>
        </Button>
      </div>
    </div>
  )
}
