'use client'

import { Button } from '@/components/ui/button'

// This page shows when something goes wrong
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="flex items-center justify-center min-h-[60vh] p-4">
      <div className="max-w-md w-full bg-red-50 border-2 border-red-200 rounded-lg p-8 text-center">
        
        {/* Error Icon */}
        <div className="text-6xl mb-4">😵</div>
        
        {/* Error Title */}
        <h2 className="text-2xl font-bold text-red-900 mb-2">
          Oops! Something went wrong
        </h2>

        {/* Error Message */}
        <p className="text-red-800 mb-6">
          {error.message || 'An unexpected error occurred'}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col gap-2">
          <Button onClick={reset} className="w-full">
            Try Again
          </Button>
          <Button
            onClick={() => (window.location.href = '/')}
            variant="outline"
            className="w-full"
          >
            Go to Homepage
          </Button>
        </div>
      </div>
    </div>
  )
}