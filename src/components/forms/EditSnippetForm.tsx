'use client'

import { useState, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { updateSnippet } from '@/actions/snippet-actions'
import { useRouter } from 'next/navigation'

type EditSnippetFormProps = {
  snippet: {
    id: number
    title: string
    code: string
  }
}

export default function EditSnippetForm({ snippet }: EditSnippetFormProps) {
  const router = useRouter()
  
  // Track if form is being submitted
  const [isPending, startTransition] = useTransition()
  
  // Store current values of form fields
  const [title, setTitle] = useState(snippet.title)
  const [code, setCode] = useState(snippet.code)
  
  // Store error message if something goes wrong
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  // This runs when user clicks "Save Changes"
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    // Step 1: Prevent page reload (default form behavior)
    e.preventDefault()
    
    // Step 2: Clear any previous error messages
    setErrorMessage(null)
    
    // Step 3: Get the form data
    const formData = new FormData(e.currentTarget)
    
    // Step 4: Try to save the changes
    startTransition(async () => {
      try {
        await updateSnippet(snippet.id, formData)
        // If successful, user will be redirected automatically
        
      } catch (error) {
        // If something went wrong, show the error
        if (error instanceof Error) {
          setErrorMessage(error.message)
        } else {
          setErrorMessage('Failed to save changes')
        }
        
        console.error('Update failed:', error)
      }
    })
  }

  // This runs when user clicks "Cancel"
  const handleCancel = () => {
    router.push(`/snippet/${snippet.id}`)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      
      {/* Error Message Box (only shows if there's an error) */}
      {errorMessage && (
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded">
          <div className="flex items-center gap-2">
            <span className="text-lg">⚠️</span>
            <div>
              <p className="font-semibold">Error</p>
              <p className="text-sm">{errorMessage}</p>
            </div>
          </div>
        </div>
      )}

      {/* Title Input Field */}
      <div>
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          name="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., React useState hook"
          required
          disabled={isPending}  // Disable while saving
          minLength={3}
          maxLength={100}
        />
        <p className="text-xs text-gray-500 mt-1">
          {title.length} / 100 characters
        </p>
      </div>

      {/* Code Input Field */}
      <div>
        <Label htmlFor="code">Code</Label>
        <Textarea
          id="code"
          name="code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          rows={15}
          placeholder="Paste your code here..."
          className="font-mono text-sm"
          required
          disabled={isPending}  // Disable while saving
          minLength={10}
        />
        <p className="text-xs text-gray-500 mt-1">
          At least 10 characters required
        </p>
      </div>

      {/* Save and Cancel Buttons */}
      <div className="flex gap-2">
        <Button 
          type="submit" 
          className="flex-1"
          disabled={isPending}  // Disable while saving
        >
          {isPending ? 'Saving...' : 'Save Changes'}
        </Button>
        
        <Button
          type="button"
          variant="outline"
          className="flex-1"
          onClick={handleCancel}
          disabled={isPending}  // Disable while saving
        >
          Cancel
        </Button>
      </div>
    </form>
  )
}