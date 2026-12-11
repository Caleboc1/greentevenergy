import Link from "next/link";
import { Icon } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="container-wide flex min-h-[65vh] flex-col items-start justify-center py-24">
      <p className="eyebrow text-moss">404</p>
      <h1 className="mt-4 display max-w-3xl text-5xl leading-[0.98] md:text-7xl">
        This page is not powered.
      </h1>
      <p className="mt-5 max-w-md text-base leading-7 text-muted">
        The link may be wrong, or the page may have moved. Head back to the
        homepage to find your way.
      </p>
      <Link href="/" className="btn btn-primary mt-8">
        Back home
        <Icon name="arrow" className="h-4 w-4" />
      </Link>
    </section>
  );
}