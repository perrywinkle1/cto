export default function HomePage() {
  return (
    <section className="container py-10">
      <h1 className="text-3xl font-bold tracking-tight">Accessible Next.js 14 Starter</h1>
      <p className="mt-4 max-w-prose text-lg text-neutral-700 dark:text-neutral-300">
        This project is initialized with TypeScript, Tailwind CSS, ESLint (with accessibility
        and Prettier), and is configured for static export and Vercel deployment.
      </p>
      <ul className="mt-6 list-disc pl-6 space-y-2">
        <li>A skip link is available for keyboard users.</li>
        <li>Semantic landmarks include header, main, and footer.</li>
        <li>Tailwind includes a high-contrast color palette and responsive font scale.</li>
        <li>Animations respect the prefers-reduced-motion setting.</li>
      </ul>
    </section>
  );
}
