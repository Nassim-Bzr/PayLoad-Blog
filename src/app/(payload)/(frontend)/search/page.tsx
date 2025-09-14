import React from 'react'
import { Search } from '@/components/Search'

interface SearchPageProps {
  searchParams: Promise<{
    q?: string
  }>
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const resolvedSearchParams = await searchParams
  const query = resolvedSearchParams.q || ''

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">Recherche</h1>
        
        {/* Composant de recherche */}
        <div className="mb-8">
          <Search placeholder="Rechercher dans le blog..." />
        </div>

        {/* Résultats de recherche */}
        {query && (
          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-4">
              Résultats pour : "{query}"
            </h2>
            
            <div className="space-y-4">
              {/* Ici, tu pourras ajouter la logique pour afficher les résultats */}
              <p className="text-gray-600">
                Fonctionnalité de recherche en cours de développement...
              </p>
              <p className="text-sm text-gray-500">
                Terme recherché : {query}
              </p>
            </div>
          </div>
        )}

        {!query && (
          <div className="text-center text-gray-600">
            <p>Tapez votre recherche ci-dessus pour trouver du contenu.</p>
          </div>
        )}
      </div>
    </div>
  )
}

// Métadonnées pour SEO
export async function generateMetadata({ searchParams }: SearchPageProps) {
  const resolvedSearchParams = await searchParams
  const query = resolvedSearchParams.q || ''
  
  return {
    title: query ? `Recherche : ${query}` : 'Recherche',
    description: query 
      ? `Résultats de recherche pour "${query}"` 
      : 'Recherchez du contenu sur notre blog',
  }
}
