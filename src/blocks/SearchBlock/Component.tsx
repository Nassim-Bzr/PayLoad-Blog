'use client'
import React from 'react'
import { Search } from '@/components/Search'

export type SearchBlockType = {
  searchLabel?: string
  placeholder?: string
  showButton?: boolean
  searchType?: 'navigate' | 'realtime'
  customStyles?: {
    width?: 'small' | 'medium' | 'large' | 'full'
    alignment?: 'left' | 'center' | 'right'
  }
  blockType: 'searchBlock'
}

export const SearchBlockComponent: React.FC<SearchBlockType> = ({
  searchLabel = "🔍 Input recherche",
  placeholder = "Rechercher...",
  showButton = true,
  searchType = "navigate",
  customStyles = { width: 'medium', alignment: 'center' }
}) => {
  // Classes CSS pour la largeur
  const widthClasses = {
    small: 'max-w-xs',   // 300px
    medium: 'max-w-sm',  // 400px  
    large: 'max-w-md',   // 500px
    full: 'w-full'
  }

  // Classes CSS pour l'alignement
  const alignmentClasses = {
    left: 'mr-auto',
    center: 'mx-auto', 
    right: 'ml-auto'
  }

  // Fonction de recherche personnalisée pour éviter la redirection automatique
  const handleSearch = (query: string) => {
    if (searchType === 'realtime') {
      // Ici tu peux ajouter ta logique de recherche en temps réel
      console.log('Recherche en temps réel:', query)
      // Par exemple, filtrer une liste d'éléments, faire un appel API, etc.
    } else {
      // Pour le mode navigate, on ne fait rien automatiquement
      // L'utilisateur doit cliquer sur le bouton de recherche
      console.log('Recherche naviguée:', query)
    }
  }

  const containerClasses = `
    ${widthClasses[customStyles.width || 'medium']} 
    ${alignmentClasses[customStyles.alignment || 'center']}
  `.trim()

  return (
    <div className={containerClasses}>
      <Search
        searchLabel={searchLabel}
        placeholder={placeholder}
        showButton={showButton}
        onSearch={handleSearch}
      />
    </div>
  )
}
