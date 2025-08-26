import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Login | Polling App',
  description: 'Login to your polling app account',
}

export default function LoginPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-center mb-6">Login</h1>
        <div className="bg-card p-6 rounded-lg border">
          <p className="text-muted-foreground text-center">
            Login form will be implemented here with authentication features.
          </p>
          <div className="mt-4 space-y-2">
            <div className="text-sm text-muted-foreground">
              Features to implement:
            </div>
            <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1">
              <li>Email/password login</li>
              <li>OAuth providers (Google, GitHub)</li>
              <li>Password reset</li>
              <li>Remember me functionality</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
