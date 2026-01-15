// This file handles all our error messages in one place

// Function to show user-friendly error messages
export function getUserFriendlyError(error: unknown): string {
    // If it's a regular Error object
    if (error instanceof Error) {
      return error.message
    }
    
    // If it's just a string
    if (typeof error === 'string') {
      return error
    }
    
    // If we don't know what it is, show a generic message
    return 'Something went wrong. Please try again.'
  }
  
  // Function to check if input is valid
  export function validateSnippet(title: string, code: string): string | null {
    // Check if title is empty
    if (!title || title.trim() === '') {
      return 'Please enter a title'
    }
    
    // Check if title is too short
    if (title.length < 3) {
      return 'Title must be at least 3 characters long'
    }
    
    // Check if title is too long
    if (title.length > 100) {
      return 'Title is too long (maximum 100 characters)'
    }
    
    // Check if code is empty
    if (!code || code.trim() === '') {
      return 'Please enter some code'
    }
    
    // Check if code is too short
    if (code.length < 10) {
      return 'Code must be at least 10 characters long'
    }
    
    // Everything is good!
    return null
  }