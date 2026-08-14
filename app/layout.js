import "./globals.css";

export const metadata = {
  title: "Bake05 | Popravka računara",
  description:
    "Brza, pouzdana i povoljna popravka računara. Uklanjanje virusa, nadogradnja hardvera, vraćanje podataka i još mnogo toga.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="bs">
      <body className="flex min-h-screen flex-col bg-gray-50 text-gray-900 antialiased dark:bg-gray-950 dark:text-gray-100">
        {children}
      </body>
    </html>
  );
}
