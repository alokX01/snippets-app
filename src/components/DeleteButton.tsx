'use client'

import { useState, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { deleteSnippet } from '@/actions/snippet-actions'

type DeleteButtonProps = {
  snippetId: number
  snippetTitle: string
  variant?: 'default' | 'destructive' | 'outline' | 'ghost'
  size?: 'default' | 'sm' | 'lg'
}

export default function DeleteButton({ 
  snippetId, 
  snippetTitle,
  variant = 'destructive',
  size = 'default'
}: DeleteButtonProps) {
  // State to track if button is loading
  const [isPending, startTransition] = useTransition()
  
  // State to store error message (if any)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleDelete = () => {
    // Step 1: Ask user to confirm
    const userConfirmed = confirm(
      `Are you sure you want to delete "${snippetTitle}"?\n\nYou cannot undo this!`
    )

    // Step 2: If user clicked "Cancel", stop here
    if (!userConfirmed) {
      return
    }

    // Step 3: Clear any previous error messages
    setErrorMessage(null)
    
    // Step 4: Start the delete process
    startTransition(async () => {
      try {
        // Try to delete the snippet
        await deleteSnippet(snippetId)
        
        // If we get here, it worked! (user will be redirected)
        
      } catch (error) {
        // If something went wrong, show the error message
        if (error instanceof Error) {
          setErrorMessage(error.message)
        } else {
          setErrorMessage('Failed to delete snippet')
        }
        
        console.error('Delete failed:', error)
      }
    })
  }

  return (
    <div>
      {/* The Delete Button */}
      <Button
        onClick={handleDelete}
        variant={variant}
        size={size}
        disabled={isPending}  // Disable button while deleting
      >
        {isPending ? 'Deleting...' : 'Delete'}
      </Button>
      
      {/* Error Message (only shows if there's an error) */}
      {errorMessage && (
        <div className="mt-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
          ⚠️ {errorMessage}
        </div>
      )}
    </div>
  )
}