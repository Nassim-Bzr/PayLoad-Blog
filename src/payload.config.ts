// storage-adapter-import-placeholder
import { postgresAdapter } from "@payloadcms/db-postgres";
import { payloadCloudPlugin } from "@payloadcms/payload-cloud";
import { searchPlugin } from "@payloadcms/plugin-search";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import path from "path";
import { buildConfig } from "payload";
import sharp from "sharp";
import { fileURLToPath } from "url";
import { Media } from "./collections/Media";
import { Posts } from "./collections/Posts";
import { Users } from "./collections/Users";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
	admin: {
		// user: Users.slug,
		// importMap: {
		// 	baseDir: path.resolve(dirname),
		// },
		// livePreview: {
		// 	url: ({ data, collectionConfig }) =>
		// 		`https://localhost:3000/posts/${collectionConfig?.slug}/${data?.slug}`,
		// 	collections: ["posts"],
		// },
	},
	collections: [Users, Media, Posts],
	editor: lexicalEditor(),
	secret: process.env.PAYLOAD_SECRET || "",
	typescript: {
		outputFile: path.resolve(dirname, "payload-types.ts"),
	},
	db: postgresAdapter({
		pool: {
			connectionString: process.env.DATABASE_URL || "",
		},
	}),
	sharp,
	plugins: [
		payloadCloudPlugin(),
		// searchPlugin({
		// 	collections: ["posts"],
		// 	// beforeSync: beforeSyncWithSearch,
		// 	// searchOverrides: {
		// 	// 	fields: ({ defaultFields }) => {
		// 	// 		return [...defaultFields, ...searchFields]
		// 	// 	},
		// 	// 	admin: {
		// 	// 		group: 'Admin',
		// 	// 	}
		// 	// }
		// }),
		// storage-adapter-placeholder
	],
});
