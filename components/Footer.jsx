import Link from "next/link";

const defaultLinks = [
  { href: "/", text: "Početna" },
  { href: "/about", text: "O nama" },
  { href: "/contact", text: "Kontakt" },
];

export default function Footer({ links = defaultLinks }) {
  return (
    <footer className="mt-auto border-t border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          © {new Date().getFullYear()} Bake05. Sva prava zadržana.
        </p>
        <nav className="flex gap-6" aria-label="Navigacija u podnožju">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 transition-colors hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
            >
              {link.text}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
