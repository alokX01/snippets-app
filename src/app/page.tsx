import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh]">
      <h1 className="text-4xl font-bold mb-4">Code Snippets Manager</h1>
      <p className="text-gray-600 mb-8 text-center max-w-md">
        Save, organize, and access your favorite code snippets anytime, anywhere.
      </p>
      <div className="flex gap-4">
        <Link href="/snippets">
          <Button>View All Snippets</Button>
        </Link>
        <Link href="/snippet/new">
          <Button variant="outline">Create New Snippet</Button>
        </Link>
      </div>
    </div>
  )
}