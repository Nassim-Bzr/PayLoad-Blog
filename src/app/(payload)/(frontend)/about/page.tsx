import Link from "next/dist/client/link";
import Image from "next/image";
import { getPayload } from "payload";
import config from "@/payload.config";

type Post = {
	id: number;
	title: string;
	content: {
		root: {
			children: { type: string; children?: { text: string }[] }[];
		};
	};
	author: {
		name: string;
		email: string;
		role: string;
	};
	coverImage?: {
		url: string;
		alt?: string;
	};
	createdAt: string;
};

async function getPosts(): Promise<Post[]> {
	try {
		const payloadConfig = await config;
		const payload = await getPayload({ config: payloadConfig });

		const posts = await payload.find({
			collection: "posts",
			depth: 1,
			sort: "-createdAt",
			where: {
				status: {
					equals: "published",
				},
			},
		});

		return posts.docs as Post[];
	} catch (error) {
		console.error("Error fetching posts:", error);
		return [];
	}
}

export default async function PostsPage() {
	const posts = await getPosts();
	console.log(posts);
	return (
		<div className="posts-container">
			<div className="container">
				<h1>Page a propos</h1>
			</div>
		</div>
	);
}
