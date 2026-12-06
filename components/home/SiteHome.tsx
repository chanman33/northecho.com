import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

const navLink =
  "text-[15px] font-bold text-ink no-underline decoration-harbor decoration-2 underline-offset-[3px] hover:text-harbor hover:underline";

const navLinkActive =
  "text-[15px] font-bold text-harbor underline decoration-harbor decoration-2 underline-offset-[3px]";

const footerLink = "text-caption text-paper no-underline hover:underline";

export function SiteHome({
  active,
  children,
}: {
  active?: "capacity";
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen flex-col bg-paper">
      <header className="sticky top-0 z-20 h-[72px] border-b border-rule bg-paper">
        <div className="mx-auto flex h-full max-w-container items-center gap-6 px-6">
          <a href="/" className="inline-flex shrink-0 items-center no-underline">
            <Logo />
          </a>
          <nav className="ml-auto flex items-center gap-6 md:gap-8" aria-label="Primary">
            <a href="/#research" className={`${navLink} hidden md:inline`}>
              Research
            </a>
            <a href="/#financing" className={`${navLink} hidden md:inline`}>
              Financing
            </a>
            <a href="/capacity" className={active === "capacity" ? navLinkActive : navLink}>
              Capacity
            </a>
          </nav>
          <div className="hidden md:block">
            {active === "capacity" ? (
              <Button href="#capacity">Request capacity</Button>
            ) : (
              <Button href="mailto:invest@northecho.com">Start a conversation</Button>
            )}
          </div>
        </div>
      </header>
      <div className="flex-1">{children}</div>
      <footer className="bg-harbor text-paper">
        <div className="mx-auto flex max-w-container flex-col gap-6 px-6 py-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <a href="/" className="inline-flex shrink-0 items-center no-underline">
              <Logo variant="reversed" />
            </a>
            <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
              <a href="/#research" className={footerLink}>
                Research
              </a>
              <a href="/#financing" className={footerLink}>
                Financing
              </a>
              <a href="/capacity" className={footerLink}>
                Capacity
              </a>
              <a href="mailto:invest@northecho.com" className={`${footerLink} underline`}>
                invest@northecho.com
              </a>
            </nav>
          </div>
          <p className="max-w-prose text-caption text-paper">
            North Echo is an investment firm focused on the compute infrastructure behind AI.
            Nothing on this site is an offer to sell securities, or a commitment to lend.
          </p>
        </div>
      </footer>
    </main>
  );
}
