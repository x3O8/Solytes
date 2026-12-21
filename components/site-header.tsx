'use client';

import Image from '@/components/optimized-image';
import Link from '@/components/site-link';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowUpRight, Search, ShoppingBag, X } from 'lucide-react';
import { type SyntheticEvent, useCallback, useEffect, useRef, useState } from 'react';
import { QuoteBasket } from '@/components/quote-basket';
import { products } from '@/lib/products';
import { useQuoteBasket } from '@/lib/quote-basket-store';

const navItems = [
  ['Products', '/products'],
  ['Installation', '/solar-installation'],
  ['Cleaning', '/panel-cleaning'],
  ['Projects', '/projects'],
  ['Gallery', '/gallery'],
  ['About', '/about'],
];
const menuGroups = [
  { title: 'Explore', links: [
    ['Solar lighting', '/products'],
    ['Home installation & EPC', '/solar-installation'],
    ['Panel cleaning', '/panel-cleaning'],
    ['EPC projects', '/projects'],
    ['Solar calculator', '/calculator'],
    ['Applications gallery', '/gallery'],
  ] },
  { title: 'Company', links: [
    ['About Solytes', '/about'],
    ['Get in touch', '/contact'],
  ] },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [basketOpen, setBasketOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [basket, setBasket] = useQuoteBasket();
  const basketCount = Object.values(basket).reduce((sum, qty) => sum + qty, 0);
  const quoteItems = products
    .filter((product) => basket[product.slug])
    .map((product) => ({ product, quantity: basket[product.slug] }));
  const closeBasket = useCallback(() => setBasketOpen(false), []);
  const changeQuantity = useCallback(
    (slug: string, quantity: number) => {
      setBasket((current) => ({
        ...current,
        [slug]: Math.min(999, Math.max(1, Math.round(quantity))),
      }));
    },
    [setBasket],
  );
  const removeItem = useCallback(
    (slug: string) => {
      setBasket((current) => {
        const next = { ...current };
        delete next[slug];
        return next;
      });
    },
    [setBasket],
  );

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  function handleSearch(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
    router.push(trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : '/products');
  }

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 50);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      dialog.showModal();
      const closeOnBackdrop = (event: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) setOpen(false);
      };
      dialog.addEventListener('pointerdown', closeOnBackdrop);
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        dialog.removeEventListener('pointerdown', closeOnBackdrop);
        document.body.style.overflow = previousOverflow;
        dialog.close();
      };
    }
    dialog.close();
  }, [open]);

  return (
    <>
      <header className={`cinematic-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="cinematic-header-inner">
          <nav className="cinematic-links" aria-label="Main navigation">
            {navItems.map(([label, href]) => (
              <Link key={href} href={href} aria-current={pathname.startsWith(href) ? 'page' : undefined}>
                {label}
              </Link>
            ))}
          </nav>
          <Link href="/" className="cinematic-brand" aria-label="Solytes home">
            <Image src="/solytes_logo.png" alt="" width={1825} height={327} sizes="210px" priority />
          </Link>
          <div className="cinematic-actions">
            <search className={`cinematic-inline-search ${searchOpen ? 'is-open' : ''}`}>
              {searchOpen ? (
                <form onSubmit={handleSearch}>
                  <Search size={15} aria-hidden="true" />
                  <input
                    ref={searchInputRef}
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search lights…"
                    aria-label="Search solar products"
                  />
                  <button
                    type="button"
                    className="cinematic-search-close"
                    aria-label="Close search"
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery('');
                    }}
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  className="cinematic-search-btn"
                  aria-label="Search solar products"
                  aria-expanded={searchOpen}
                  onClick={() => setSearchOpen(true)}
                >
                  <Search size={17} aria-hidden="true" />
                </button>
              )}
            </search>
            <button
              type="button"
              className="cinematic-basket"
              onClick={() => setBasketOpen(true)}
              aria-label={`Open quote basket, ${basketCount} items`}
            >
              <ShoppingBag size={18} aria-hidden="true" />
              {basketCount > 0 ? <b>{basketCount}</b> : null}
            </button>
            <Link href="/contact" className="cinematic-enquire">Enquire now</Link>
            <button type="button" className="cinematic-menu-button" aria-label="Open navigation" aria-expanded={open} aria-controls="site-navigation-menu" onClick={() => setOpen(true)}>
              <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
                {[5, 12, 19].flatMap((cx) => [5, 12, 19].map((cy) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.6" />))}
              </svg>
            </button>
          </div>
        </div>
      </header>
      <QuoteBasket
        open={basketOpen}
        items={quoteItems}
        onClose={closeBasket}
        onQuantityChange={changeQuantity}
        onRemove={removeItem}
      />
      <dialog ref={dialogRef} id="site-navigation-menu" className="site-navigation-menu" aria-labelledby="site-menu-title" onCancel={() => setOpen(false)} onClose={() => setOpen(false)}>
        <div className="site-menu-top">
          <h2 id="site-menu-title">Menu</h2>
          <button type="button" aria-label="Close navigation" onClick={() => setOpen(false)}><X size={22} /></button>
        </div>
        <Link href="/contact" className="button button-dark site-menu-cta" onClick={() => setOpen(false)}>Plan your solar project <ArrowUpRight size={18} /></Link>
        <nav aria-label="All navigation">
          {menuGroups.map((group) => (
            <div className="site-menu-group" key={group.title}>
              <h3>{group.title}</h3>
              {group.links.map(([label, href]) => (
                <Link key={href} href={href} aria-current={pathname.startsWith(href) ? 'page' : undefined} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={17} /></Link>
              ))}
            </div>
          ))}
        </nav>
        <a href="mailto:info@solytes.com" className="site-menu-email">info@solytes.com</a>
      </dialog>
    </>
  );
}
