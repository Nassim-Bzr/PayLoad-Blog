import { Block } from 'payload/types'

export const CompanyInfo: Block = {
  slug: 'companyInfo',
  labels: {
    singular: 'Informations Entreprise',
    plural: 'Informations Entreprises',
  },
  fields: [
    {
      name: 'companyName',
      type: 'text',
      label: 'Nom de l\'entreprise',
      required: true,
    },
    {
      name: 'companyTagline',
      type: 'text',
      label: 'Slogan / Tagline',
      admin: {
        description: 'Ex: "bâtisseurs d\'avenir"'
      }
    },
    {
      name: 'companyLogo',
      type: 'upload',
      relationTo: 'media',
      label: 'Logo de l\'entreprise',
      admin: {
        description: 'Logo de l\'entreprise (optionnel)'
      }
    },
    {
      name: 'aboutCompany',
      type: 'textarea',
      label: 'À propos de l\'entreprise',
      required: true,
      admin: {
        description: 'Description de l\'entreprise et de ses activités'
      }
    },
    {
      name: 'activitySector',
      type: 'text',
      label: 'Secteur d\'activité',
      required: true,
      admin: {
        description: 'Ex: "Ingénierie et conseil en bâtiment, transports, énergie et environnement"'
      }
    },
    {
      name: 'companySize',
      type: 'select',
      label: 'Taille de l\'entreprise',
      options: [
        {
          label: 'Très petite entreprise (TPE)',
          value: 'tpe'
        },
        {
          label: 'Petite et moyenne entreprise (PME)',
          value: 'pme'
        },
        {
          label: 'Entreprise de taille intermédiaire (ETI)',
          value: 'eti'
        },
        {
          label: 'Grande entreprise',
          value: 'large'
        }
      ],
      required: true,
    },
    {
      name: 'entropyProduct',
      type: 'text',
      label: 'Produit Entropy utilisé',
      admin: {
        description: 'Ex: "Fluidity", "Autre produit Entropy"'
      }
    },
    {
      name: 'customStyles',
      type: 'group',
      label: 'Styles personnalisés',
      fields: [
        {
          name: 'backgroundColor',
          type: 'select',
          label: 'Couleur de fond',
          options: [
            {
              label: 'Blanc',
              value: 'white'
            },
            {
              label: 'Gris clair',
              value: 'light-gray'
            },
            {
              label: 'Beige',
              value: 'beige'
            }
          ],
          defaultValue: 'white'
        },
        {
          name: 'borderColor',
          type: 'select',
          label: 'Couleur de bordure',
          options: [
            {
              label: 'Gris',
              value: 'gray'
            },
            {
              label: 'Violet',
              value: 'purple'
            },
            {
              label: 'Bleu',
              value: 'blue'
            }
          ],
          defaultValue: 'gray'
        }
      ]
    }
  ],
}
