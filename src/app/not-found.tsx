import Link from 'next/link'
import { Button } from '@/components/ui/button'

// This page shows when user visits a page that doesn't exist
export default function NotFoundPage() {
  return (
    <div className="flex items-center justify-center min-h-[60vh] p-4">
      <div className="max-w-md w-full text-center">
        
        {/* Big 404 Number */}
        <h1 className="text-9xl font-bold text-gray-300">404</h1>
        
        {/* Title */}
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Page Not Found
        </h2>
        
        {/* Explanation */}
        <p className="text-gray-600 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>

        {/* Buttons to help user */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/">
            <Button>Go to Homepage</Button>
          </Link>
          <Link href="/snippets">
            <Button variant="outline">View All Snippets</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}