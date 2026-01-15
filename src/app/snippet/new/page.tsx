import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { createSnippet } from "@/actions/snippet-actions"

// Page to create a new snippet
export default function NewSnippetPage() {
  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Create New Snippet</h1>

      {/* Form that creates a snippet */}
      <form action={createSnippet} className="space-y-4">
        
        {/* Title Input */}
        <div>
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            name="title"
            placeholder="e.g., React useState hook"
            required
            minLength={3}
            maxLength={100}
          />
          <p className="text-xs text-gray-500 mt-1">
            Between 3 and 100 characters
          </p>
        </div>

        {/* Code Input */}
        <div>
          <Label htmlFor="code">Code</Label>
          <Textarea
            id="code"
            name="code"
            rows={10}
            placeholder="Paste your code here..."
            className="font-mono text-sm"
            required
            minLength={10}
          />
          <p className="text-xs text-gray-500 mt-1">
            At least 10 characters required
          </p>
        </div>

        {/* Submit Button */}
        <Button type="submit" className="w-full">
          Create Snippet
        </Button>
      </form>
    </div>
  )
}
