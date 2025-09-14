import type { Block } from "payload";

export const SearchBlock: Block = {
	slug: "searchBlock",
	labels: {
		singular: "Composant de Recherche",
		plural: "Composants de Recherche",
	},
	fields: [
		{
			name: "searchLabel",
			type: "text",
			label: "Label de recherche",
			defaultValue: "🔍 Input recherche",
			admin: {
				description: "Texte affiché au-dessus du champ de recherche"
			}
		},
		{
			name: "placeholder",
			type: "text",
			label: "Placeholder",
			defaultValue: "Rechercher...",
			admin: {
				description: "Texte d'aide affiché dans le champ"
			}
		},
		{
			name: "showButton",
			type: "checkbox",
			label: "Afficher le bouton de recherche",
			defaultValue: true,
			admin: {
				description: "Cocher pour afficher le bouton de recherche"
			}
		},
		{
			name: "searchType",
			type: "select",
			label: "Type de recherche",
			options: [
				{ label: "Navigation vers page de résultats", value: "navigate" },
				{ label: "Recherche en temps réel", value: "realtime" },
			],
			defaultValue: "navigate",
			admin: {
				description: "Choisir le comportement lors de la recherche"
			}
		},
		{
			name: "customStyles",
			type: "group",
			label: "Styles personnalisés",
			admin: {
				description: "Options pour personnaliser l'apparence"
			},
			fields: [
				{
					name: "width",
					type: "select",
					label: "Largeur",
					options: [
						{ label: "Petite (300px)", value: "small" },
						{ label: "Moyenne (400px)", value: "medium" },
						{ label: "Grande (500px)", value: "large" },
						{ label: "Pleine largeur", value: "full" },
					],
					defaultValue: "medium"
				},
				{
					name: "alignment",
					type: "select",
					label: "Alignement",
					options: [
						{ label: "Gauche", value: "left" },
						{ label: "Centré", value: "center" },
						{ label: "Droite", value: "right" },
					],
					defaultValue: "center"
				}
			]
		}
	],
};
