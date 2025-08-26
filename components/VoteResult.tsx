'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'

interface VoteOption {
  id: string
  text: string
  votes: number
  percentage: number
}

interface VoteResultProps {
  pollTitle: string
  totalVotes: number
  options: VoteOption[]
  isLive?: boolean
}

export function VoteResult({ 
  pollTitle, 
  totalVotes, 
  options, 
  isLive = false 
}: VoteResultProps) {
  const winningOption = options.reduce((prev, current) => 
    prev.votes > current.votes ? prev : current
  )

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl">{pollTitle}</CardTitle>
          {isLive && (
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              Live
            </Badge>
          )}
        </div>
        <CardDescription>
          Total votes: {totalVotes.toLocaleString()}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {options.map((option) => (
            <div key={option.id} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium text-sm">{option.text}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    {option.votes.toLocaleString()} votes
                  </span>
                  <span className="text-sm font-semibold">
                    {option.percentage.toFixed(1)}%
                  </span>
                  {option.id === winningOption.id && totalVotes > 0 && (
                    <Badge variant="default" className="text-xs">
                      Leading
                    </Badge>
                  )}
                </div>
              </div>
              <Progress 
                value={option.percentage} 
                className="h-2"
              />
            </div>
          ))}
        </div>
        
        {totalVotes === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            No votes yet. Be the first to vote!
          </div>
        )}
        
        <div className="mt-6 pt-4 border-t">
          <div className="text-xs text-muted-foreground">
            {isLive ? 'Results update in real-time' : 'Final results'}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Example usage component for demonstration
export function VoteResultExample() {
  const sampleData = {
    pollTitle: "What's your favorite programming language?",
    totalVotes: 1247,
    options: [
      { id: '1', text: 'JavaScript', votes: 456, percentage: 36.6 },
      { id: '2', text: 'Python', votes: 389, percentage: 31.2 },
      { id: '3', text: 'TypeScript', votes: 234, percentage: 18.8 },
      { id: '4', text: 'Go', votes: 168, percentage: 13.5 }
    ]
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <VoteResult {...sampleData} isLive={true} />
    </div>
  )
}
