import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { Menu, Moon, Sun, X } from "lucide-react";
import { showAcademics } from "@/data/academics";
import { byCategory } from "@/data/work";

const menuItems = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Reviews", href: "/#testimonials" },
  { label: "About", href: "/#about" },
  { label: "Questions", href: "/#faq" },
  ...(showAcademics ? [{ label: "Academics", href: "/academics" }] : []),
];

const photo = byCategory("logo")[0];

const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const flip = () => {
    const change = () => setTheme(resolvedTheme === "dark" ? "light" : "dark");
    // Cross-fade the two themes where the browser can.
    if ("startViewTransition" in document)
      document.startViewTransition(() => flushSync(change));
    else change();
  };
  return (
    <button
      type="button"
      onClick={flip}
      aria-label="Switch between light and dark mode"
      className="grid size-11 place-items-center rounded-full transition-colors hover:bg-foreground/10 active:bg-foreground/15"
    >
      <Moon aria-hidden className="size-5 dark:hidden" />
      <Sun aria-hidden className="hidden size-5 dark:block" />
    </button>
  );
};

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 md:bg-background/85 md:backdrop-blur-xl">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-card focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a
          href="/"
          className="flex min-h-11 items-center gap-2.5 whitespace-nowrap font-display font-semibold min-[360px]:text-lg"
        >
          {photo && (
            <img
              src={photo.small}
              alt=""
              width={36}
              height={36}
              className="size-9 rounded-xl object-cover"
            />
          )}
          Tanjib Ahmed
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex">
            {menuItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="flex min-h-11 items-center px-3 text-sm text-muted-foreground transition-colors hover:text-foreground lg:px-4"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <a
            href="/#contact"
            className="btn btn-quiet hidden min-h-11 px-5 text-sm sm:inline-flex"
          >
            Contact
          </a>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-medium active:bg-foreground/10 lg:hidden"
          >
            {open ? (
              <X aria-hidden className="size-5" />
            ) : (
              <Menu aria-hidden className="size-5" />
            )}
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="border-t duration-300 animate-in fade-in-0 slide-in-from-top-2 lg:hidden"
      >
        <ul className="wrap py-3">
          {[...menuItems, { label: "Contact", href: "/#contact" }].map(
            (item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center font-display text-2xl font-medium active:text-muted-foreground"
                >
                  {item.label}
                </a>
              </li>
            ),
          )}
        </ul>
      </nav>
    </header>
  );
};
