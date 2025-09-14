'use client'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import React, { useState, useEffect } from 'react'
import { useDebounce } from '@/utilities/useDebounce'
import { useRouter } from 'next/navigation'

export interface SearchProps {
  placeholder?: string
  searchLabel?: string
  onSearch?: (query: string) => void
  className?: string
  showButton?: boolean
}

export const Search: React.FC<SearchProps> = ({
  placeholder = "Rechercher",
  searchLabel = "Recherche",
  onSearch,
  className,
  showButton = true
}) => {
  const [value, setValue] = useState('')
  const router = useRouter()

  const debouncedValue = useDebounce(value, 500)

  useEffect(() => {
    if (onSearch) {
      onSearch(debouncedValue)
    } else {
      // Navigation par défaut vers la page de recherche
      router.push(`/search${debouncedValue ? `?q=${encodeURIComponent(debouncedValue)}` : ''}`)
    }
  }, [debouncedValue, router, onSearch])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (onSearch) {
      onSearch(value)
    } else {
      router.push(`/search?q=${encodeURIComponent(value)}`)
    }
  }

  const containerStyle = {
    width: '100%',
    maxWidth: '400px',
    margin: '0 auto'
  }

  const formStyle = {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.75rem',
    padding: '1rem',
    backgroundColor: '#f8f9fa',
    border: '2px dashed #6c757d',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
  }

  const inputGroupStyle = {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.5rem'
  }

  const buttonStyle = {
    alignSelf: 'flex-start' as const,
    padding: '0.5rem 1rem',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '1.25rem',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease-in-out',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: '44px',
    minHeight: '44px'
  }

  return (
    <div style={containerStyle} className={className}>
      <form onSubmit={handleSubmit} style={formStyle}>
        <div style={inputGroupStyle}>
          <Label htmlFor="search" style={{ fontSize: '0.875rem', fontWeight: 500, color: '#495057' }}>
            {searchLabel}
          </Label>
          <Input
            id="search"
            type="text"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder={placeholder}
          />
        </div>
        
        {showButton && (
          <button 
            type="submit" 
            style={buttonStyle}
            aria-label="Lancer la recherche"
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#0056b3'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#007bff'}
          >
            🔍
          </button>
        )}
      </form>
    </div>
  )
}
