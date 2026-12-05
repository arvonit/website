import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import Image, { ImageProps } from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';
import Layout from '../../../components/layout';
import { getAmericanDate, getPostFromSlug, getPostSlugs } from '../../../lib/utils';
import rehypeImageSize from '../../../lib/rehype-image-size';

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

// Only the slugs from generateStaticParams exist. Anything else, like /blog/test, gets the 404 page
// instead of crashing while trying to read a markdown file that isn't there.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostFromSlug(slug);
  return {
    title: post.title,
    alternates: {
      canonical: `/blog/${slug}`
    }
  };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = getPostFromSlug(slug);

  return (
    <Layout>
      <h1 className="mt-4 text-2xl font-bold tracking-tight">{post.title}</h1>
      <time dateTime={post.date} className="mt-2 block text-sm text-subtle">
        {getAmericanDate(new Date(post.date))}
      </time>

      <article className="prose prose-site mt-10 max-w-none">
        <MDXRemote
          source={post.body}
          options={{
            mdxOptions: {
              rehypePlugins: [rehypeSlug, [rehypeImageSize, { root: 'public' }]],
              remarkPlugins: [remarkGfm]
            }
          }}
          components={{
            img: (props) => (
              <Image
                {...(props as ImageProps)}
                alt={props.alt || 'Image'}
                sizes="(min-width: 768px) 720px, 100vw"
                className="h-auto w-full"
              />
            )
          }}
        />
      </article>
    </Layout>
  );
}
