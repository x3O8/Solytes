'use client';

import Image from '@/components/optimized-image';
import Link from '@/components/site-link';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowUpRight, Search, ShoppingBag, X } from 'lucide-react';
import { type SyntheticEvent, useCallback, useEffect, useRef, useState } from 'react';
import { QuoteBasket } from '@/components/quote-basket';
import { products } from '@/lib/products';
import styles from './site-header.module.css';
import { useQuoteBasket } from '@/lib/quote-basket-store';

const navItems = [
  ['Products', '/products'],
  ['Installation', '/solar-installation'],
  ['Cleaning', '/panel-cleaning'],
  ['Projects', '/projects'],
];
const serviceOptions = [
  { label: 'Home installation', href: '/solar-installation', keywords: 'solar panels rooftop roof EPC site visit services' },
  { label: 'Maintenance and cleaning', href: '/panel-cleaning', keywords: 'solar panels panel care wash dust services' },
  { label: 'Solar calculator', href: '/calculator', keywords: 'bill savings estimate system size' },
];

const destinations = [
  { label: 'Solar lighting', href: '/products', image: '/solar-application-garden.png' },
  { label: 'Home installation', href: '/solar-installation', image: '/solar-tour/installation.jpg' },
  { label: 'Panel cleaning', href: '/panel-cleaning', image: '/solar-tour/maintenance.jpg' },
  { label: 'EPC projects', href: '/projects', image: '/home-process-deliver.png' },
  { label: 'Solar calculator', href: '/calculator', image: '/solar-landscape-continuum.png' },
];

const moreLinks = [
  ['About us', '/about'],
  ['Gallery', '/gallery'],
  ['FAQs', '/#home-faq-title'],
  ['Get in touch', '/contact'],
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState(destinations[0]);
  const [basketOpen, setBasketOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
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

  function closeSearch() {
    setSearchOpen(false);
    setSearchQuery('');
  }

  useEffect(() => {
    if (!searchOpen) return;
    searchInputRef.current?.focus();
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeSearch();
        searchButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', dismiss);
    return () => document.removeEventListener('keydown', dismiss);
  }, [searchOpen]);

  const query = searchQuery.trim();
  const terms = query.toLowerCase().split(/\s+/);
  const matches = (text: string) => terms.every(term => text.toLowerCase().includes(term));
  const services = serviceOptions.filter(item => matches(item.label + ' ' + item.keywords));
  const suggestions = products.filter(item => matches(item.name + ' ' + item.category + ' ' + item.summary)).slice(0, 4);
  const catalog = query ? `/products?q=${encodeURIComponent(query)}` : '/products';

  function handleSearch(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const service = services.find(item => item.label.toLowerCase() === query.toLowerCase())
      ?? (services.length === 1 && !suggestions.length ? services[0] : undefined);
    closeSearch();
    router.push(service?.href ?? catalog);
  }

  useEffect(() => {
    let previous: boolean | undefined;
    const update = () => {
      const next = window.scrollY > 50;
      if (next === previous) return;
      previous = next;
      setScrolled(next);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  const openMenu = useCallback(() => {
    setPreview(destinations.find(item => pathname.startsWith(item.href)) ?? destinations[0]);
    setOpen(true);
  }, [pathname]);

  useEffect(() => {
    window.addEventListener('solytes:open-menu', openMenu);
    return () => window.removeEventListener('solytes:open-menu', openMenu);
  }, [openMenu]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      dialog.showModal();
      dialog.scrollTop = 0;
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
            <search className="cinematic-inline-search"
              onBlur={event => {
                if (!event.currentTarget.contains(event.relatedTarget)) closeSearch();
              }}>
              <button type="button" className="cinematic-search-btn" aria-label="Search"
                ref={searchButtonRef} aria-expanded={searchOpen}
                onClick={() => searchOpen ? closeSearch() : setSearchOpen(true)}>
                <Search size={17} aria-hidden="true" />
              </button>
              {searchOpen && (
                <div className="site-search-panel">
                  <form onSubmit={handleSearch}>
                    <Search size={15} aria-hidden="true" />
                    <input ref={searchInputRef} type="search" value={searchQuery}
                      onChange={event => setSearchQuery(event.target.value)}
                      placeholder="Search" aria-label="Search" autoComplete="off" />
                    <button type="button" className="cinematic-search-close" aria-label="Close search"
                      onClick={() => { closeSearch(); searchButtonRef.current?.focus(); }}>
                      <X size={15} aria-hidden="true" />
                    </button>
                  </form>
                  {services.length > 0 && <strong>Services</strong>}
                  {services.map(item => (
                    <Link key={item.href} href={item.href} onClick={closeSearch}>
                      {item.label}<ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  ))}
                  {suggestions.length > 0 && <strong>Products</strong>}
                  {suggestions.map(item => (
                    <Link key={item.slug} href={`/products/${item.slug}`} onClick={closeSearch}>
                      {item.name}<ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  ))}
                  {!services.length && !suggestions.length && <p>No matching products or services.</p>}
                  <Link href={catalog} onClick={closeSearch}>{query ? 'Search product catalog' : 'View all products'}</Link>
                </div>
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
            <button type="button" className={`cinematic-menu-button ${styles.trigger}`} aria-label="Open navigation"
              aria-expanded={open} aria-haspopup="dialog" aria-controls="site-menu" onClick={openMenu}>
              <span aria-hidden="true" />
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
      <dialog ref={dialogRef} id="site-menu" className={styles.menu} aria-label="Site navigation"
        onCancel={() => setOpen(false)} onClose={() => setOpen(false)}>
        <div className={styles.bar}>
          <button type="button" aria-label="Close navigation" onClick={() => setOpen(false)}>
            Close <X size={19} aria-hidden="true" />
          </button>
          <Link href="/" aria-label="Solytes home" onClick={() => setOpen(false)}>
            <Image src="/solytes_logo.png" alt="" width={1825} height={327} sizes="150px" />
          </Link>
        </div>
        <div className={styles.content}>
          <nav aria-label="All navigation" className={styles.links}>
            {destinations.map(item => (
              <Link key={item.href} href={item.href} aria-current={pathname.startsWith(item.href) ? 'page' : undefined}
                data-active={preview.href === item.href}
                onPointerEnter={() => setPreview(item)} onFocus={() => setPreview(item)}
                onClick={() => setOpen(false)}>
                {item.label}<ArrowUpRight aria-hidden="true" />
              </Link>
            ))}
          </nav>
          <nav aria-label="Company" className={styles.secondary}>
            {moreLinks.map(([label, href]) => (
              <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}
                onClick={() => setOpen(false)}>{label}</Link>
            ))}
            <a href="mailto:info@solytes.com">info@solytes.com</a>
          </nav>
          <div className={styles.visual}>
            {destinations.map(item => (
              <Image key={item.href} src={item.image} fill alt="" sizes="(max-width: 700px) 90vw, 480px"
                data-active={preview.href === item.href} />
            ))}
            <Link href="/contact" onClick={() => setOpen(false)}>
              Plan your solar project <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
