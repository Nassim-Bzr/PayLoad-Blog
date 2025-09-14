import type { Block } from "payload";

export const ButtonCTA: Block = {
	slug: "buttonCTA",
	labels: {
		singular: "Button CTA",
		plural: "Buttons CTA",
	},
	fields: [
		{
			name: "label",
			type: "text",
			required: true,
			label: "Texte du bouton",
		},
		{
			name: "url",
			type: "text",
			required: true,
			label: "Lien du bouton",
		},
		{
			name: "style",
			type: "select",
			label: "Style",
			options: [
				{ label: "Primary", value: "primary" },
				{ label: "Secondary", value: "secondary" },
			],
			defaultValue: "primary",
		},
	],
};
