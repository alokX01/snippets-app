'use server'

import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import { validateSnippet } from "@/lib/errors"

// ═══════════════════════════════════════════════════════════
// CREATE NEW SNIPPET
// ═══════════════════════════════════════════════════════════
export async function createSnippet(formData: FormData) {
  try {
    // Step 1: Get data from form
    const title = formData.get('title') as string
    const code = formData.get('code') as string
    
    // Step 2: Clean up the data (remove extra spaces)
    const cleanTitle = title?.trim()
    const cleanCode = code?.trim()
    
    // Step 3: Check if data is valid
    const validationError = validateSnippet(cleanTitle, cleanCode)
    if (validationError) {
      // If there's an error, throw it so user sees it
      throw new Error(validationError)
    }
    
    // Step 4: Save to database
    const newSnippet = await prisma.snippet.create({
      data: {
        title: cleanTitle,
        code: cleanCode
      }
    })
    
    // Step 5: Tell Next.js to refresh the snippets list
    revalidatePath('/snippets')
    
    // Step 6: Send user to the new snippet page
    redirect(`/snippet/${newSnippet.id}`)
    
  } catch (error) {
    // If anything goes wrong, show a helpful message
    console.error('Error creating snippet:', error)
    
    // If it's a redirect (which is normal), let it through
    if (error instanceof Error && error.message.includes('NEXT_REDIRECT')) {
      throw error
    }
    
    // Otherwise, show the error to the user
    throw new Error(error instanceof Error ? error.message : 'Failed to create snippet')
  }
}

// ═══════════════════════════════════════════════════════════
// UPDATE EXISTING SNIPPET
// ═══════════════════════════════════════════════════════════
export async function updateSnippet(id: number, formData: FormData) {
  try {
    // Step 1: Get data from form
    const title = formData.get('title') as string
    const code = formData.get('code') as string
    
    // Step 2: Clean up the data
    const cleanTitle = title?.trim()
    const cleanCode = code?.trim()
    
    // Step 3: Check if data is valid
    const validationError = validateSnippet(cleanTitle, cleanCode)
    if (validationError) {
      throw new Error(validationError)
    }
    
    // Step 4: Update in database
    await prisma.snippet.update({
      where: { id },
      data: {
        title: cleanTitle,
        code: cleanCode
      }
    })
    
    // Step 5: Refresh the cache
    revalidatePath('/snippets')
    revalidatePath(`/snippet/${id}`)
    
    // Step 6: Go back to the snippet page
    redirect(`/snippet/${id}`)
    
  } catch (error) {
    console.error('Error updating snippet:', error)
    
    // Check if it's a "snippet not found" error
    if (error instanceof Error && error.message.includes('Record to update not found')) {
      throw new Error('Snippet not found. It may have been deleted.')
    }
    
    // Allow redirects
    if (error instanceof Error && error.message.includes('NEXT_REDIRECT')) {
      throw error
    }
    
    throw new Error(error instanceof Error ? error.message : 'Failed to update snippet')
  }
}

// ═══════════════════════════════════════════════════════════
// DELETE SNIPPET
// ═══════════════════════════════════════════════════════════
export async function deleteSnippet(id: number) {
  try {
    // Step 1: Delete from database
    await prisma.snippet.delete({
      where: { id }
    })
    
    // Step 2: Refresh the snippets list
    revalidatePath('/snippets')
    
    // Step 3: Send user back to snippets list
    redirect('/snippets')
    
  } catch (error) {
    console.error('Error deleting snippet:', error)
    
    // Check if snippet was already deleted
    if (error instanceof Error && error.message.includes('Record to delete does not exist')) {
      throw new Error('Snippet not found. It may have been already deleted.')
    }
    
    // Allow redirects
    if (error instanceof Error && error.message.includes('NEXT_REDIRECT')) {
      throw error
    }
    
    throw new Error('Failed to delete snippet. Please try again.')
  }
}