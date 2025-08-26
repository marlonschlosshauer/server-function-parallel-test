import { getUserData, getNotifications, getAnalytics, getRecentActivity, getSystemStatus } from "@/lib/server-actions"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

// Force dynamic rendering to ensure fresh data on each request
export const dynamic = "force-dynamic"

export default async function DemoPage() {
  const startTime = Date.now()

  // Execute all server actions in parallel
  const [userData, notifications, analytics, recentActivity, systemStatus] = await Promise.all([
    getUserData(),
    getNotifications(),
    getAnalytics(),
    getRecentActivity(),
    getSystemStatus(),
  ])

  const loadTime = Date.now() - startTime

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Server Actions Demo</h1>
        <p className="text-muted-foreground">This page loads data from 5 server actions, each taking ~3 seconds</p>
        <Badge variant="outline" className="text-sm">
          Total load time: {(loadTime / 1000).toFixed(2)}s
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* User Data */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={userData.avatar || "/placeholder.svg"} alt={userData.name} />
                <AvatarFallback>
                  {userData.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              User Profile
            </CardTitle>
            <CardDescription>Current user information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <div>
              <strong>Name:</strong> {userData.name}
            </div>
            <div>
              <strong>Email:</strong> {userData.email}
            </div>
            <div>
              <strong>ID:</strong> {userData.id}
            </div>
            <div className="flex items-center gap-2">
              <strong>Status:</strong>
              <Badge variant={userData.isVerified ? "default" : "secondary"}>
                {userData.isVerified ? "Verified" : "Unverified"}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>{notifications.length} new notifications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {notifications.map((notification) => (
              <div key={notification.id} className="border-l-2 border-primary pl-3">
                <div className="flex items-center gap-2">
                  <strong className="text-sm">{notification.title}</strong>
                  <Badge variant="outline" className="text-xs">
                    {notification.type}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{notification.message}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Analytics */}
        <Card>
          <CardHeader>
            <CardTitle>Analytics</CardTitle>
            <CardDescription>Site performance metrics</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <strong>Page Views:</strong>
                <div className="text-2xl font-bold text-primary">{analytics.pageViews.toLocaleString()}</div>
              </div>
              <div>
                <strong>Visitors:</strong>
                <div className="text-2xl font-bold text-primary">{analytics.uniqueVisitors.toLocaleString()}</div>
              </div>
              <div>
                <strong>Bounce Rate:</strong>
                <div className="text-lg font-semibold">{analytics.bounceRate}%</div>
              </div>
              <div>
                <strong>Conversion:</strong>
                <div className="text-lg font-semibold">{analytics.conversionRate}%</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest system events</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex justify-between items-center text-sm">
                <span>{activity.action}</span>
                <span className="text-muted-foreground text-xs">
                  {new Date(activity.timestamp).toLocaleTimeString()}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* System Status */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>System Status</CardTitle>
            <CardDescription>Service health monitoring</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {systemStatus.map((service) => (
                <div key={service.name} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <strong className="text-sm">{service.name}</strong>
                    <Badge variant={service.status === "operational" ? "default" : "destructive"}>
                      {service.status}
                    </Badge>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Uptime: {service.uptime}% | Response: {service.responseTime}ms
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="text-center">
        <p className="text-sm text-muted-foreground">
          Refresh the page to see new data and experience the loading delay
        </p>
      </div>
    </div>
  )
}
