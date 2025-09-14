// blocks/ClientQuote.ts
import type { Block } from "payload";

export const ClientQuote: Block = {
	slug: "clientQuote",
	labels: {
		singular: "Citation client",
		plural: "Citations client",
	},
	fields: [
		{
			name: "quote",
			type: "textarea",
			label: "Texte de la citation",
			required: true,
		},
		{
			name: "author",
			type: "text",
			label: "Auteur",
		},
		{
			name: "role",
			type: "text",
			label: "Rôle de l’auteur",
		},
	],
};
