'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Copy, Download, Share2, QrCode } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

interface QRCodeCardProps {
  pollUrl: string
  pollTitle: string
  isActive?: boolean
}

export function QRCodeCard({ 
  pollUrl, 
  pollTitle, 
  isActive = true 
}: QRCodeCardProps) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(pollUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy: ', err)
    }
  }

  const downloadQRCode = () => {
    // TODO: Implement QR code download functionality
    console.log('Downloading QR code for:', pollUrl)
  }

  const shareUrl = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: pollTitle,
          text: `Vote on: ${pollTitle}`,
          url: pollUrl,
        })
      } catch (err) {
        console.error('Error sharing:', err)
      }
    } else {
      // Fallback to copying URL
      copyToClipboard()
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <QrCode className="h-5 w-5" />
            Share Poll
          </CardTitle>
          <Badge variant={isActive ? "default" : "secondary"}>
            {isActive ? "Active" : "Inactive"}
          </Badge>
        </div>
        <CardDescription>
          Share this poll with your audience using the QR code or link
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* QR Code Placeholder */}
        <div className="flex justify-center">
          <div className="w-48 h-48 bg-muted rounded-lg flex items-center justify-center border-2 border-dashed">
            <div className="text-center">
              <QrCode className="h-12 w-12 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                QR Code will be generated here
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Using a QR code library like qrcode.js
              </p>
            </div>
          </div>
        </div>

        {/* URL Input */}
        <div className="space-y-2">
          <Label htmlFor="poll-url">Poll URL</Label>
          <div className="flex gap-2">
            <Input
              id="poll-url"
              value={pollUrl}
              readOnly
              className="flex-1"
            />
            <Button
              variant="outline"
              size="icon"
              onClick={copyToClipboard}
              disabled={!isActive}
            >
              <Copy className="h-4 w-4" />
            </Button>
          </div>
          {copied && (
            <p className="text-sm text-green-600">URL copied to clipboard!</p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={downloadQRCode}
            disabled={!isActive}
            className="flex-1"
          >
            <Download className="h-4 w-4 mr-2" />
            Download QR
          </Button>
          <Button
            variant="outline"
            onClick={shareUrl}
            disabled={!isActive}
            className="flex-1"
          >
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
        </div>

        {/* Instructions */}
        <div className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
          <p className="font-medium mb-1">How to use:</p>
          <ul className="space-y-1 text-xs">
            <li>• Scan the QR code with any smartphone camera</li>
            <li>• Or share the URL directly with participants</li>
            <li>• Voters can access the poll instantly</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}

// Example usage component
export function QRCodeCardExample() {
  return (
    <div className="max-w-md mx-auto p-4">
      <QRCodeCard
        pollUrl="https://polling-app.com/poll/abc123"
        pollTitle="What's your favorite programming language?"
        isActive={true}
      />
    </div>
  )
}
