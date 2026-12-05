import { Metadata } from 'next';
import BlogPostCard from '../../components/blog-post-card';
import Layout from '../../components/layout';
import { getPosts } from '../../lib/utils';

export const metadata: Metadata = {
  title: 'Blog',
  alternates: {
    canonical: '/blog'
  }
};

export default function Blog() {
  const posts = getPosts();

  return (
    <Layout>
      <h1 className="text-2xl font-bold tracking-tight">Blog</h1>
      <p className="mt-3 leading-7 text-muted">Occasional writing about software and setups.</p>

      <div className="mt-10 space-y-8">
        {posts.map((post) => (
          <BlogPostCard key={post.slug} post={post} />
        ))}
      </div>
    </Layout>
  );
}
