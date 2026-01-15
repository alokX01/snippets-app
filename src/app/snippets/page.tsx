import Link from "next/link"
import { Button } from "@/components/ui/button"
import { prisma } from "@/lib/prisma"
import { Snippet } from "@prisma/client"
import DeleteButton from "@/components/DeleteButton"

export default async function SnippetsPage() {
  const snippets = await prisma.snippet.findMany({
    orderBy: { createdAt: "desc" },
  })

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">All Snippets</h1>
        <Link href="/snippet/new">
          <Button>New Snippet</Button>
        </Link>
      </div>

      {snippets.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">No snippets yet!</p>
          <Link href="/snippet/new">
            <Button>Create Your First Snippet</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {snippets.map((snippet: Snippet) => (
            <div
              key={snippet.id}
              className="flex justify-between items-center bg-gray-100 p-4 rounded hover:bg-gray-200 transition"
            >
              <div className="flex-1">
                <Link href={`/snippet/${snippet.id}`}>
                  <h3 className="font-semibold hover:text-blue-600 cursor-pointer">
                    {snippet.title}
                  </h3>
                </Link>
                <p className="text-sm text-gray-500">
                  {/* Use suppressHydrationWarning for dates */}
                  <span suppressHydrationWarning>
                    {new Date(snippet.createdAt).toLocaleDateString()}
                  </span>
                </p>
              </div>

              <div className="flex gap-2">
                <Link href={`/snippet/${snippet.id}`}>
                  <Button variant="ghost" size="sm">View</Button>
                </Link>

                <Link href={`/snippet/${snippet.id}/edit`}>
                  <Button variant="outline" size="sm">Edit</Button>
                </Link>

                <DeleteButton
                  snippetId={snippet.id}
                  snippetTitle={snippet.title}
                  size="sm"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}