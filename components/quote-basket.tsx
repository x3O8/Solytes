'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { ArrowUpRight, MessageCircle, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import Image from '@/components/optimized-image';
import Link from '@/components/site-link';
import { buildWhatsAppHref } from '@/lib/contact';
import { formatPrice, type Product } from '@/lib/products';
import styles from './quote-basket.module.css';

export type QuoteLine = { product: Product; quantity: number };

type Props = {
  open: boolean;
  items: QuoteLine[];
  onClose: () => void;
  onQuantityChange: (slug: string, quantity: number) => void;
  onRemove: (slug: string) => void;
};

export function QuoteBasket({
  open,
  items,
  onClose,
  onQuantityChange,
  onRemove,
}: Props) {
  const [removed, setRemoved] = useState<QuoteLine | null>(null);
  const [editing, setEditing] = useState<{ slug: string; value: string } | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const units = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce(
    (total, { product, quantity }) => total + product.price * quantity,
    0,
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !open) return;
    setRemoved(null);
    setEditing(null);
    const trigger = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (trigger instanceof HTMLElement && trigger.isConnected)
        trigger.focus({ preventScroll: true });
    };
  }, [open]);

  const quoteHref = (origin: string) => {
    const body = [
      'Hello Solytes,',
      '',
      'I would like a quote for:',
      ...items.map(
        ({ product, quantity }) =>
          `${product.name} — quantity ${quantity}\nUnit price: ${formatPrice(product.price)}\nLine total: ${formatPrice(product.price * quantity)}\n${origin}/products/${product.slug}`,
      ),
      '',
      `Product subtotal: ${formatPrice(subtotal)}`,
      'Shipping and final pricing are confirmed with your quote.',
      '',
      'Site location:',
      'Application / area to light:',
      'Preferred timeline:',
      'Name and phone number:',
    ].join('\n');
    return `mailto:info@solytes.com?subject=${encodeURIComponent('Solar lighting quote request')}&body=${encodeURIComponent(body)}`;
  };

  const whatsappMessage = [
    'Hi Solytes, I would like a quote for:',
    ...items.map(
      ({ product, quantity }) =>
        `• ${product.name} × ${quantity} (${formatPrice(product.price * quantity)})`,
    ),
    '',
    `Subtotal: ${formatPrice(subtotal)}`,
    'Please confirm availability and delivery.',
  ].join('\n');
  const whatsappHref = buildWhatsAppHref(whatsappMessage);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onPointerDown={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        )
          onClose();
      }}
    >
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Your project, your shortlist</p>
          <h2 id={titleId}>
            Your cart <span>({units})</span>
          </h2>
        </div>
        <button
          type="button"
          className={styles.iconButton}
          aria-label="Close quote basket"
          onClick={onClose}
          autoFocus
        >
          <X size={20} aria-hidden="true" />
        </button>
      </header>
      <p id={descriptionId} className={styles.description}>
        {items.length
          ? `${units} ${units === 1 ? 'unit' : 'units'} selected. Review your basket and send your quote request.`
          : 'Save the lights you like and request a quote when you are ready.'}
      </p>

      {removed && !items.some(item => item.product.slug === removed.product.slug) && (
        <div className={styles.undo}>
          <output>{removed.product.name} removed</output>
          <button type="button" onClick={() => {
            onQuantityChange(removed.product.slug, removed.quantity);
            setRemoved(null);
          }}>Undo</button>
        </div>
      )}

      <div className={styles.content}>
        {items.length ? (
          <ul className={styles.list}>
            {items.map(({ product, quantity }) => (
              <li className={styles.line} key={product.slug}>
                <Link
                  href={`/products/${product.slug}`}
                  className={styles.thumbnail}
                  onClick={onClose}
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <Image
                    src={product.image}
                    alt=""
                    width={80}
                    height={80}
                    sizes="80px"
                  />
                </Link>
                <div className={styles.lineDetails}>
                  <p className={styles.category}>{product.category}</p>
                  <Link
                    href={`/products/${product.slug}`}
                    className={styles.productName}
                    onClick={onClose}
                  >
                    {product.name}
                  </Link>
                  <p className={styles.unitPrice}>
                    {formatPrice(product.price)} <span>each</span>
                  </p>
                  <div className={styles.lineActions}>
                    <fieldset
                      className={styles.quantity}
                      aria-label={`Quantity for ${product.name}`}
                    >
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${product.name}`}
                        disabled={quantity <= 1}
                        onClick={() =>
                          onQuantityChange(
                            product.slug,
                            Math.max(1, quantity - 1),
                          )
                        }
                      >
                        <Minus size={14} aria-hidden="true" />
                      </button>
                      <input
                        aria-label={`Quantity of ${product.name}`}
                        inputMode="numeric"
                        maxLength={3}
                        value={editing?.slug === product.slug ? editing.value : quantity}
                        onFocus={event => event.currentTarget.select()}
                        onChange={event => {
                          const value = event.target.value;
                          if (!/^\d{0,3}$/.test(value)) return;
                          setEditing({ slug: product.slug, value });
                          if (Number(value) > 0) onQuantityChange(product.slug, Number(value));
                        }}
                        onBlur={() => setEditing(null)}
                        onKeyDown={event => {
                          if (event.key === 'Enter') event.currentTarget.blur();
                        }}
                      />
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${product.name}`}
                        disabled={quantity >= 999}
                        onClick={() =>
                          onQuantityChange(
                            product.slug,
                            Math.min(999, quantity + 1),
                          )
                        }
                      >
                        <Plus size={14} aria-hidden="true" />
                      </button>
                    </fieldset>
                    <button
                      type="button"
                      className={styles.remove}
                      aria-label={`Remove ${product.name} from quote basket`}
                      onClick={() => {
                        setRemoved({ product, quantity });
                        onRemove(product.slug);
                      }}
                    >
                      Remove
                    </button>
                  </div>
                  <p className={styles.lineTotal}>
                    <span>Line total</span>
                    <strong>{formatPrice(product.price * quantity)}</strong>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>
              <ShoppingBag size={28} strokeWidth={1.4} aria-hidden="true" />
            </span>
            <h3>Your next project starts here.</h3>
            <p>
              Add products to compare your options and build a quote basket for
              our team.
            </p>
            <Link href="/products#explore-products" className={styles.primaryButton} onClick={onClose}>
              Browse products <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>

      {items.length > 0 && (
        <footer className={styles.footer}>
          <div className={styles.subtotal}>
            <span>Product subtotal</span>
            <strong aria-live="polite">{formatPrice(subtotal)}</strong>
          </div>
          <p>Shipping and final pricing are confirmed with your quote.</p>
          <a
            className={styles.whatsappButton}
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={17} aria-hidden="true" /> Request quote on WhatsApp
          </a>
          <a
            className={styles.emailButton}
            href="mailto:info@solytes.com"
            onClick={(event) => {
              event.currentTarget.href = quoteHref(window.location.origin);
            }}
          >
            Request via email <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <small>
            Review the message in WhatsApp before sending.
          </small>
          <button
            type="button"
            className={styles.continueButton}
            onClick={onClose}
          >
            Continue browsing
          </button>
        </footer>
      )}
    </dialog>
  );
}
