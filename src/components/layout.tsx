import Header from './header';

interface Props {
  children: React.ReactNode;
}

export default function Layout({ children }: Props) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
      <Header />

      <div className="mt-14 sm:mt-16">{children}</div>
    </main>
  );
}
