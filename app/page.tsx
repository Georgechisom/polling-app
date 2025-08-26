import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { VoteResultExample } from "@/components/VoteResult";
import { QRCodeCardExample } from "@/components/QRCodeCard";
import { Vote, BarChart3, QrCode, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Welcome to Polling App</h1>
        <p className="text-xl text-muted-foreground mb-8">
          Create, share, and analyze polls with ease
        </p>
        <div className="flex gap-4 justify-center">
          <Button asChild size="lg">
            <Link href="/polls/new">Create Poll</Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="/login">Login</Link>
          </Button>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <Card>
          <CardHeader className="text-center">
            <Vote className="h-8 w-8 mx-auto mb-2" />
            <CardTitle className="text-lg">Easy Voting</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground text-center">
              Simple and intuitive voting interface for all users
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="text-center">
            <BarChart3 className="h-8 w-8 mx-auto mb-2" />
            <CardTitle className="text-lg">Real-time Results</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground text-center">
              Watch results update live as votes come in
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="text-center">
            <QrCode className="h-8 w-8 mx-auto mb-2" />
            <CardTitle className="text-lg">QR Code Sharing</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground text-center">
              Share polls instantly with QR codes
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="text-center">
            <Users className="h-8 w-8 mx-auto mb-2" />
            <CardTitle className="text-lg">User Management</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground text-center">
              Secure authentication and user accounts
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Component Examples */}
      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold mb-4">Live Results Example</h2>
          <VoteResultExample />
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">QR Code Sharing Example</h2>
          <QRCodeCardExample />
        </div>
      </div>

      {/* Getting Started */}
      <div className="mt-12 text-center">
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Getting Started</CardTitle>
            <CardDescription>Ready to create your first poll?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div>
                <div className="font-semibold mb-2">1. Create Account</div>
                <p className="text-muted-foreground">
                  Sign up for free to start creating polls
                </p>
              </div>
              <div>
                <div className="font-semibold mb-2">2. Create Poll</div>
                <p className="text-muted-foreground">
                  Add your question and options
                </p>
              </div>
              <div>
                <div className="font-semibold mb-2">3. Share & Analyze</div>
                <p className="text-muted-foreground">
                  Share with QR codes and view real-time results
                </p>
              </div>
            </div>
            <Button asChild className="mt-4">
              <Link href="/polls/new">Create Your First Poll</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
