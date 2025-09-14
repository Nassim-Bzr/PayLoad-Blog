import { headers as getHeaders } from "next/headers.js";
import Image from "next/image";
import Link from "next/link";
import { getPayload } from "payload";
import React from "react";

import config from "@/payload.config";
import "./styles.css";

type Post = {
	id: number;
	title: string;
	content: {
		root: {
			children: { type: string; children?: { text: string }[] }[];
		};
	};
	author: {
		name?: string;
		email: string;
		role: string;
	};
	coverImage?: {
		url: string;
		alt?: string;
	};
	createdAt: string;
};

async function getRecentPosts(): Promise<Post[]> {
	const res = await fetch("http://localhost:3000/api/posts?depth=1&limit=3", {
		cache: "no-store",
	});
	const data = await res.json();
	return data.docs;
}

export default async function HomePage() {
	const headers = await getHeaders();
	const payloadConfig = await config;
	const payload = await getPayload({ config: payloadConfig });
	const { user } = await payload.auth({ headers });

	const recentPosts = await getRecentPosts();

	return (
		<div className="homepage">
			{/* Hero Section */}
			<section className="hero">
				<div className="hero-container">
					<div className="hero-content">
						<div className="hero-badge">
							<span className="badge-text">✨ Nouveau blog</span>
						</div>
						<h1 className="hero-title">
							Bienvenue sur <span className="hero-highlight">MonBlog</span>
						</h1>
						<p className="hero-description">
							Découvrez nos articles sur la technologie, le design et
							l'innovation. Restez à jour avec les dernières tendances et
							insights de notre équipe.
						</p>

						<div className="hero-actions">
							<Link href="/posts" className="cta-primary">
								Découvrir les articles
								<svg
									className="cta-arrow"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M9 5l7 7-7 7"
									/>
								</svg>
							</Link>
							<Link href="#about" className="cta-secondary">
								En savoir plus
							</Link>
						</div>

						{user && (
							<div className="welcome-user">
								<div className="user-avatar">
									{user.email?.charAt(0).toUpperCase()}
								</div>
								<p className="user-greeting">
									Bon retour, <strong>{user.email?.split("@")[0]}</strong> !
								</p>
							</div>
						)}
					</div>

					<div className="hero-visual">
						<div className="visual-card">
							<div className="card-header">
								<div className="card-dots">
									<span className="dot red"></span>
									<span className="dot yellow"></span>
									<span className="dot green"></span>
								</div>
							</div>
							<div className="card-content">
								<div className="code-lines">
									<div className="code-line">
										<span className="code-comment">// Créez des articles</span>
									</div>
									<div className="code-line">
										<span className="code-keyword">const</span>{" "}
										<span className="code-variable">article</span> = {"{"}
									</div>
									<div className="code-line indent">
										<span className="code-property">title</span>:{" "}
										<span className="code-string">"Mon super article"</span>,
									</div>
									<div className="code-line indent">
										<span className="code-property">published</span>:{" "}
										<span className="code-boolean">true</span>
									</div>
									<div className="code-line">{"}"}</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Recent Posts Section */}
			{recentPosts.length > 0 && (
				<section className="recent-posts">
					<div className="section-container">
						<div className="section-header">
							<h2 className="section-title">Articles récents</h2>
							<p className="section-subtitle">
								Nos dernières publications pour rester informé
							</p>
						</div>

						<div className="posts-preview">
							{recentPosts.map((post) => (
								<article key={post.id} className="post-preview-card">
									{post.coverImage?.url && (
										<div className="preview-image">
											<Image
												src={post.coverImage.url}
												alt={post.coverImage.alt || "Image de l'article"}
												width={400}
												height={250}
												className="preview-img"
											/>
										</div>
									)}
									<div className="preview-content">
										<div className="preview-meta">
											<span className="preview-author">
												{post.author?.name ||
													post.author?.email?.split("@")[0] ||
													"Anonyme"}
											</span>
											<span className="preview-date">
												{new Date(post.createdAt).toLocaleDateString("fr-FR", {
													day: "numeric",
													month: "short",
												})}
											</span>
										</div>
										<h3 className="preview-title">{post.title}</h3>
										<p className="preview-excerpt">
											{post.content?.root?.children?.[0]?.children?.[0]?.text?.substring(
												0,
												100,
											)}
											...
										</p>
										<Link href={`/posts/${post.id}`} className="preview-link">
											Lire la suite →
										</Link>
									</div>
								</article>
							))}
						</div>

						<div className="section-cta">
							<Link href="/posts" className="view-all-btn">
								Voir tous les articles
							</Link>
						</div>
					</div>
				</section>
			)}

			{/* About Section */}
			<section className="about" id="about">
				<div className="section-container">
					<div className="about-content">
						<div className="about-text">
							<h2 className="about-title">À propos de nous</h2>
							<p className="about-description">
								Nous sommes une équipe passionnée par la technologie et
								l'innovation. Notre mission est de partager nos connaissances et
								nos découvertes avec la communauté.
							</p>
							<div className="about-stats">
								<div className="stat">
									<span className="stat-number">{recentPosts.length}+</span>
									<span className="stat-label">Articles</span>
								</div>
								<div className="stat">
									<span className="stat-number">2025</span>
									<span className="stat-label">Depuis</span>
								</div>
								<div className="stat">
									<span className="stat-number">∞</span>
									<span className="stat-label">Passion</span>
								</div>
							</div>
						</div>
						<div className="about-visual">
							<div className="about-card">
								<h4>Powered by</h4>
								<div className="tech-stack">
									<span className="tech-item">Next.js</span>
									<span className="tech-item">Payload CMS</span>
									<span className="tech-item">TypeScript</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Admin Link for authenticated users */}
			{user && (
				<div className="admin-floating">
					<a
						href={payloadConfig.routes.admin}
						className="admin-btn"
						rel="noopener noreferrer"
						target="_blank"
					>
						<svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
							<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
						</svg>
						Admin
					</a>
				</div>
			)}
		</div>
	);
}
