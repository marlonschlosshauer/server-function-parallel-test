"use server"

// Simulate async operations with 3-second delays
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function getUserData() {
  await delay(3000)

  return {
    id: Math.floor(Math.random() * 1000),
    name: "John Doe",
    email: "john.doe@example.com",
    avatar: "/diverse-user-avatars.png",
    joinedAt: new Date().toISOString(),
    isVerified: Math.random() > 0.5,
  }
}

export async function getNotifications() {
  await delay(3000)

  const notifications = [
    {
      id: 1,
      title: "Welcome!",
      message: "Thanks for joining our platform",
      type: "info",
      timestamp: new Date().toISOString(),
    },
    {
      id: 2,
      title: "New Feature",
      message: "Check out our latest update",
      type: "success",
      timestamp: new Date().toISOString(),
    },
    {
      id: 3,
      title: "Reminder",
      message: "Complete your profile setup",
      type: "warning",
      timestamp: new Date().toISOString(),
    },
  ]

  return notifications.slice(0, Math.floor(Math.random() * 3) + 1)
}

export async function getAnalytics() {
  await delay(3000)

  return {
    pageViews: Math.floor(Math.random() * 10000) + 1000,
    uniqueVisitors: Math.floor(Math.random() * 5000) + 500,
    bounceRate: Math.floor(Math.random() * 50) + 20,
    avgSessionDuration: Math.floor(Math.random() * 300) + 60,
    conversionRate: (Math.random() * 5 + 1).toFixed(2),
  }
}

export async function getRecentActivity() {
  await delay(3000)

  const activities = [
    "User logged in",
    "New order placed",
    "Profile updated",
    "Password changed",
    "Email verified",
    "Settings modified",
  ]

  return Array.from({ length: Math.floor(Math.random() * 5) + 3 }, (_, i) => ({
    id: i + 1,
    action: activities[Math.floor(Math.random() * activities.length)],
    timestamp: new Date(Date.now() - Math.random() * 86400000).toISOString(),
    user: `User ${Math.floor(Math.random() * 100) + 1}`,
  }))
}

export async function getSystemStatus() {
  await delay(3000)

  const services = ["API", "Database", "Cache", "CDN", "Email Service"]

  return services.map((service) => ({
    name: service,
    status: Math.random() > 0.2 ? "operational" : "degraded",
    uptime: (Math.random() * 10 + 90).toFixed(2),
    responseTime: Math.floor(Math.random() * 200) + 50,
  }))
}
