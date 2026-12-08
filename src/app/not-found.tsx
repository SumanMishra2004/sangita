import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="label-eyebrow">404</p>
      <h1 className="mt-3 text-3xl">Page not found</h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-10 items-center bg-primary px-5 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
      >
        Return to the homepage
      </Link>
    </div>
  );
}
