// collections/Posts.ts

import type { CollectionConfig } from "payload";
import { ButtonCTA } from "@/blocks/buttonCTA";
import { ClientQuote } from "@/blocks/ClientQuote";
import { SearchBlock } from "@/blocks/SearchBlock";
import { CompanyInfo } from "@/blocks/CompanyInfo";

export const Posts: CollectionConfig = {
	slug: "posts",
	admin: {
		useAsTitle: "title",
		// preview: (doc) => {
		// 	return `${process.env.PAYLOAD_PUBLIC_SERVER_URL}/posts/${doc.id}?preview=true`;
		// },
		livePreview: {
			url: ({ data }) => `http://localhost:3000/posts/${data?.id}`,
		},
	},
	access: {
		read: () => true, // tout le monde peut lire
		create: ({ req }) => !!req.user, // user connecté seulement
		update: ({ req }) => !!req.user, // check plus fin au champ-level
		delete: ({ req }) => !!req.user, // check plus fin au champ-level
	},
	fields: [
		{
			name: "title",
			label: "Titre",
			type: "text",
			required: true,
		},
		{
			name: "status",
			label: "Statut",
			type: "select",
			options: [
				{
					label: "Brouillon",
					value: "draft",
				},
				{
					label: "Publié",
					value: "published",
				},
			],
			defaultValue: "draft",
			admin: {
				position: "sidebar",
			},
		},
		{
			name: "content",
			label: "Contenu",
			type: "richText",
			required: true,
		},

		{
			name: "coverImage",
			label: "Image de couverture",
			type: "upload",
			relationTo: "media",
		},

		{
			name: "author",
			label: "Auteur",
			type: "relationship",
			relationTo: "users",
			required: true,
			access: {
				update: ({ req, id }) => {
					// Admin peut tout modifier
					if (req.user?.role === "admin") return true;

					// Sinon l’auteur ne peut changer que son propre champ
					return req.user?.id === id;
				},
			},
		},
		{
			name: "publishedAt",
			label: "Date de publication",
			type: "date",
		},

		{
			name: "layout",
			type: "blocks",
			blocks: [ButtonCTA, SearchBlock, ClientQuote, CompanyInfo],
		},
	],
	hooks: {
		beforeChange: [
			({ req, operation, data }) => {
				console.log("📦 Données reçues dans le hook:", data);

				if (operation === "create" && req.user) {
					return {
						...data,
						author: req.user.id,
					};
				}

				return data;
			},
		],
		afterChange: [
			({ doc, operation }) => {
				console.log(`✅ Post ${operation}:`, doc);
			},
		],
	},
};
