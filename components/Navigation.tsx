'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Home, Vote, Plus, User, BarChart3 } from 'lucide-react'
import { cn } from '@/lib/utils'

const navigationItems = [
  {
    href: '/',
    label: 'Home',
    icon: Home,
    description: 'Dashboard and overview'
  },
  {
    href: '/polls/new',
    label: 'Create Poll',
    icon: Plus,
    description: 'Create a new poll'
  },
  {
    href: '/login',
    label: 'Login',
    icon: User,
    description: 'Sign in to your account'
  }
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <Card className="p-4">
      <nav className="space-y-2">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Vote className="h-5 w-5" />
          Polling App
        </h2>
        
        {navigationItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          
          return (
            <Button
              key={item.href}
              variant={isActive ? "default" : "ghost"}
              className={cn(
                "w-full justify-start gap-3 h-auto p-3",
                isActive && "bg-primary text-primary-foreground"
              )}
              asChild
            >
              <Link href={item.href}>
                <Icon className="h-4 w-4" />
                <div className="text-left">
                  <div className="font-medium">{item.label}</div>
                  <div className="text-xs opacity-70">{item.description}</div>
                </div>
              </Link>
            </Button>
          )
        })}
        
        <div className="pt-4 border-t">
          <div className="text-xs text-muted-foreground mb-2">Quick Actions</div>
          <div className="space-y-1">
            <Button variant="outline" size="sm" className="w-full justify-start" asChild>
              <Link href="/polls/new">
                <Plus className="h-3 w-3 mr-2" />
                New Poll
              </Link>
            </Button>
            <Button variant="outline" size="sm" className="w-full justify-start" disabled>
              <BarChart3 className="h-3 w-3 mr-2" />
              Analytics
            </Button>
          </div>
        </div>
      </nav>
    </Card>
  )
}

// Compact version for mobile/smaller screens
export function CompactNavigation() {
  const pathname = usePathname()

  return (
    <nav className="flex justify-center gap-1 p-2 bg-background border-t">
      {navigationItems.map((item) => {
        const Icon = item.icon
        const isActive = pathname === item.href
        
        return (
          <Button
            key={item.href}
            variant={isActive ? "default" : "ghost"}
            size="sm"
            className={cn(
              "flex-1 flex-col gap-1 h-auto py-2",
              isActive && "bg-primary text-primary-foreground"
            )}
            asChild
          >
            <Link href={item.href}>
              <Icon className="h-4 w-4" />
              <span className="text-xs">{item.label}</span>
            </Link>
          </Button>
        )
      })}
    </nav>
  )
}
