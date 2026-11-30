import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import NavSwing from "./NavSwing";

const links = [
  { href: "/", label: "Home" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
  { href: "/#certificates", label: "Certificates" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/80 backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/80">
    <nav className="relative mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-6 py-3 sm:gap-x-6">        <Link href="/" className="whitespace-nowrap font-semibold">
          Rendy Bresman S
        </Link>

        <div className="order-3 flex w-full items-center justify-between text-sm sm:order-2 sm:ml-auto sm:w-auto sm:justify-start sm:gap-6">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-neutral-600 transition hover:text-black dark:text-neutral-400 dark:hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="order-2 sm:order-3">
          <ThemeToggle />
        </div>

        <NavSwing />
      </nav>
    </header>
  );
}