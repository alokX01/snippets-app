import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import DeleteButton from "@/components/DeleteButton"

type PageProps = {
  params: Promise<{ id: string }>
}

export default async function SnippetDetailPage({ params }: PageProps) {
  const { id } = await params
  const snippetId = Number(id)

  if (Number.isNaN(snippetId)) {
    notFound()
  }

  const snippet = await prisma.snippet.findUnique({
    where: { id: snippetId },
  })

  if (!snippet) {
    notFound()
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <Link href="/snippets">
          <Button variant="ghost">← Back to Snippets</Button>
        </Link>
      </div>

      <div className="bg-white rounded-lg border p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">{snippet.title}</h1>
            <p className="text-sm text-gray-500" suppressHydrationWarning>
              Created {new Date(snippet.createdAt).toLocaleDateString()} at{" "}
              {new Date(snippet.createdAt).toLocaleTimeString()}
            </p>
          </div>

          <div className="flex gap-2">
            <Link href={`/snippet/${snippet.id}/edit`}>
              <Button variant="outline">Edit</Button>
            </Link>

            <DeleteButton 
              snippetId={snippet.id}
              snippetTitle={snippet.title}
            />
          </div>
        </div>

        <div className="mt-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-2">CODE</h2>
          <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto">
            <code className="text-sm">{snippet.code}</code>
          </pre>
        </div>
      </div>
    </div>
  )
}