import { Metadata } from 'next';
import Link from 'next/link';
import Layout from '../components/layout';

export const metadata: Metadata = {
  title: 'Page not found'
};

export default function NotFound() {
  return (
    <Layout>
      <h1 className="text-2xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-3 leading-7 text-muted">
        This page doesn&apos;t exist or has moved.{' '}
        <Link href="/" className="link">
          Go back home
        </Link>
        .
      </p>
    </Layout>
  );
}
