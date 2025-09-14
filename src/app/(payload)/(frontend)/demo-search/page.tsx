import React from 'react'
import { Search } from '@/components/Search'

export default function SearchDemoPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Démonstration du composant Search
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Différents exemples d'utilisation du composant de recherche réutilisable
          </p>
        </div>

        {/* Composant de recherche principal */}
        <div className="max-w-md mx-auto mb-12">
          <h2 className="text-center text-lg font-semibold mb-4">Recherche principale</h2>
          <Search 
            placeholder="Rechercher un article..."
            searchLabel="🔍 Input recherche"
            showButton={true}
          />
        </div>

        {/* Exemples d'utilisation différents */}
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-4">Recherche sans bouton</h3>
            <Search 
              placeholder="Produit Entropy utilisé"
              searchLabel="Rechercher"
              showButton={false}
            />
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-4">Recherche avec callback personnalisé</h3>
            <Search 
              placeholder="Recherche avec action personnalisée..."
              searchLabel="Recherche avancée"
              onSearch={(query) => {
                alert(`Recherche personnalisée: ${query}`)
              }}
            />
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-4">Style personnalisé</h3>
            <Search 
              placeholder="Style personnalisé..."
              searchLabel="Ma recherche"
              className="custom-search"
            />
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-4">Réplique de l'image</h3>
            <Search 
              placeholder="Produit Entropy utilisé"
              searchLabel="🔍 Input recherche"
              showButton={false}
            />
          </div>
        </div>

        {/* Section d'information */}
        <div className="max-w-2xl mx-auto mt-16 bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">Props disponibles</h2>
          <div className="space-y-4 text-gray-700">
            <div>
              <strong>placeholder</strong> (string) : Texte d'aide dans l'input
            </div>
            <div>
              <strong>searchLabel</strong> (string) : Label affiché au-dessus de l'input
            </div>
            <div>
              <strong>onSearch</strong> (function) : Callback appelé lors de la recherche
            </div>
            <div>
              <strong>className</strong> (string) : Classes CSS personnalisées
            </div>
            <div>
              <strong>showButton</strong> (boolean) : Afficher le bouton de recherche
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-gray-100 rounded">
            <h3 className="font-semibold mb-2">Utilisation :</h3>
            <code className="text-sm">
              {`import { Search } from '@/components/Search'

<Search 
  placeholder="Votre recherche..."
  searchLabel="Rechercher"
  showButton={true}
  onSearch={(query) => console.log(query)}
/>`}
            </code>
          </div>
        </div>
      </div>
    </div>
  )
}
