import Link from "next/link";

export default function NotFound() {
  return (
    <div className="section-pad container-max flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
        This page has been polished away.
      </h1>
      <p className="mt-4 max-w-md text-ink/70">
        The page you&apos;re looking for doesn&apos;t exist. Explore our marble collection or get
        in touch with our team instead.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href="/" className="btn-primary">Back to Home</Link>
        <Link href="/products" className="btn-secondary">View Products</Link>
      </div>
    </div>
  );
}
