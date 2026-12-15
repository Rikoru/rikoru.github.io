import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{ paddingBlock: "var(--space-6)" }}>
      <h1>Page not found</h1>
      <p>
        That page doesn&apos;t exist (anymore). <Link href="/">Go home</Link>.
      </p>
    </div>
  );
}
