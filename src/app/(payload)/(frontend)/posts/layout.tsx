export const metadata = {
  title: 'Posts - MonBlog',
  description: 'Articles du blog',
}

export default function PostsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
