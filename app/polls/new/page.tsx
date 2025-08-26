import { Metadata } from 'next'
import { PollForm } from '@/components/PollForm'

export const metadata: Metadata = {
  title: 'Create New Poll | Polling App',
  description: 'Create a new poll for your audience',
}

export default function NewPollPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">Create New Poll</h1>
        <PollForm />
      </div>
    </div>
  )
}
