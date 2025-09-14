import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  access: {
    read: () => true, // Permet la lecture publique pour afficher les auteurs
    create: () => false, // Seuls les admins peuvent créer des users (géré ailleurs)
    update: ({ req }) => !!req.user, // Les users connectés peuvent se modifier
    delete: ({ req }) => req.user?.role === 'admin', // Seuls les admins peuvent supprimer
  },
  admin: {
    useAsTitle: 'email',
  },


  fields: [
    {
      name: 'name',
      label: 'Nom complet',
      type: 'text',
      required: false, // Temporairement optionnel pour la migration
    },
    {
      name: 'role',
      type: 'select',
      options: [
        {
          label: 'Admin',
          value: 'admin',
        },
        {
          label: 'Auteur',
          value: 'author',
        },
        
      ],

      defaultValue: 'author',
      
      }
    // Email added by default
    // Add more fields as needed
  ],

}
