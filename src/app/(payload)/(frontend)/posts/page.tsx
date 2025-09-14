import Image from "next/image";
import './posts.css';
import Link from "next/dist/client/link";
import { getPayload } from 'payload'
import config from '@/payload.config'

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
        const payloadConfig = await config
        const payload = await getPayload({ config: payloadConfig })

        const posts = await payload.find({
            collection: 'posts',
            depth: 1,
            sort: '-createdAt',
            where: {
            status: {
            equals: "published"
            }
            }

        })

        return posts.docs as Post[]
    } catch (error) {
        console.error('Error fetching posts:', error)
        return []
    }
}

export default async function PostsPage() {
    const posts = await getPosts();
    console.log(posts)
    return (
        <div className="posts-container">
            <div className="container">
                {/* Header */}
                <header className="header">
                    <h1 className="main-title">Voir comment se servir de nos outils</h1>
                    <p className="subtitle">
                        Découvrez nos derniers articles et insights
                    </p>
                </header>

                {/* Posts Grid */}
                <div className="posts-grid">
                    {posts.map((post) => (
                        <article key={post.id} className="post-card">
                            {/* Cover Image */}
                            {post.coverImage?.url && (
                                <div className="cover-image-container">
                                    <Image
                                        src={post.coverImage.url}
                                        alt={post.coverImage.alt || "Image de couverture"}
                                        width={800}
                                        height={400}
                                        className="cover-image"
                                    />
                                    <div className="image-overlay" />
                                </div>
                            )}

                            {/* Content */}
                            <div className="post-content">
                                {/* Meta info */}
                                <div className="meta-info">
                                    <div className="author-info">
                                        <div className="avatar">
                                            <span>
                                                {typeof post.author === 'object' && post.author.name
                                                    ? post.author.name.charAt(0).toUpperCase()
                                                    : typeof post.author === 'object' && post.author?.email
                                                        ? post.author.email.charAt(0).toUpperCase()
                                                        : 'A'}
                                            </span>
                                        </div>
                                        <span className="author-name">
                                            {post.author?.name || 'Anonyme'}
                                        </span>
                                    </div>
                                    <div className="separator" />
                                    <time className="post-date">
                                        {new Date(post.createdAt).toLocaleDateString('fr-FR', {
                                            day: 'numeric',
                                            month: 'long',
                                            year: 'numeric'
                                        })}
                                    </time>
                                </div>

                                {/* Title */}
                                <h2 className="post-title">{post.title}</h2>

                                {/* Content Preview */}
                                <div className="content-preview">
                                    {post.content?.root?.children?.slice(0, 2).map((block, idx) =>
                                        block.type === "paragraph" ? (
                                            <p key={idx} className="preview-paragraph">
                                                {block.children?.map((child, cidx) => (
                                                    <span key={cidx}>{child.text}</span>
                                                ))}
                                            </p>
                                        ) : null
                                    )}
                                </div>

                                {/* Footer */}
                                <div className="post-footer">
                                    <Link href={`/posts/${post.id}`} className="read-more-btn">
                                        Lire la suite
                                        <svg className="arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </Link>
                                    <div>
                                        <span className="tag">
                                            {post.author?.role || 'Article'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Empty State */}
                {posts.length === 0 && (
                    <div className="empty-state">
                        <div className="empty-icon">📝</div>
                        <h3 className="empty-title">
                            Aucun article pour le moment
                        </h3>
                        <p className="empty-description">
                            Les premiers articles arrivent bientôt !
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
