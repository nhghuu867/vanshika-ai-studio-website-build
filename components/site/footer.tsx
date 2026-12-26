import { navLinks, siteConfig } from '@/lib/site'

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-14 md:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div>
            <p className="text-2xl font-bold tracking-[0.18em]">
              VANSHIKA<span className="text-primary">.</span>
            </p>
            <p className="mt-2 text-muted-foreground">Video Editor & Creative Storyteller</p>
          </div>
          <dl className="grid gap-6 sm:grid-cols-2 sm:gap-12">
            <div>
              <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">Email</dt>
              <dd className="mt-2">
                <a href={`mailto:${siteConfig.email}`} className="hover:text-primary">
                  {siteConfig.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">YouTube</dt>
              <dd className="mt-2">
                <a href={siteConfig.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  {siteConfig.youtubeName}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="flex flex-col-reverse justify-between gap-6 border-t border-border pt-8 text-sm text-muted-foreground md:flex-row md:items-center">
          <p>© 2026 Vanshika. All rights reserved.</p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-foreground">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
