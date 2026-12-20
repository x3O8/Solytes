import type { Metadata } from 'next';
import Image from '@/components/optimized-image';
import Link from '@/components/site-link';
import { ArrowLeft, ArrowUpRight, Check, FileCheck2, MessageCircle, PackageCheck, ShieldCheck, Wrench } from 'lucide-react';
import { notFound } from 'next/navigation';
import { formatPrice, getProduct, products } from '@/lib/products';
import { ProductPurchase } from '@/components/product-purchase';
import { buildWhatsAppHref } from '@/lib/contact';

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.summary,
    openGraph: {
      title: `${product.name} | Solytes`,
      description: product.summary,
      images: [product.image],
    },
    twitter: { card: 'summary_large_image', images: [product.image] },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: `https://www.solytes.com${product.image}`,
    description: product.description,
    category: product.category,
    brand: { '@type': 'Brand', name: 'Solytes' },
    url: `https://www.solytes.com/products/${product.slug}`,
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      url: `https://www.solytes.com/products/${product.slug}`,
    },
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.solytes.com' },
      { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://www.solytes.com/products' },
      { '@type': 'ListItem', position: 3, name: product.name, item: `https://www.solytes.com/products/${product.slug}` },
    ],
  };
  const waHref = buildWhatsAppHref(
    `Hi Solytes, I'm interested in the ${product.name} (${formatPrice(product.price)}). Please share availability and delivery details.`,
  );
  const similarProducts = products
    .filter(
      (item) => item.slug !== product.slug && item.category === product.category,
    )
    .slice(0, 3);
  const fallbackSimilar =
    similarProducts.length >= 3
      ? similarProducts
      : [
          ...similarProducts,
          ...products.filter(
            (item) =>
              item.slug !== product.slug &&
              !similarProducts.some((other) => other.slug === item.slug),
          ),
        ].slice(0, 3);
  return (
    <main className="page-main product-detail">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productSchema).replace(/</g, '\\u003c'),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c'),
        }}
      />
      <div className="shell product-breadcrumb">
        <Link href="/products">
          <ArrowLeft size={15} /> All products
        </Link>
        <span>{product.category}</span>
      </div>
      <section className="shell product-detail-hero">
        <div className="product-detail-image">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 55vw"
          />
        </div>
        <div className="product-detail-copy">
          <span className="kicker">{product.category}</span>
          <h1>{product.name}</h1>
          <div className="product-detail-price">
            <strong>{formatPrice(product.price)}</strong>
            <small>Per light</small>
          </div>
          <p className="product-lead">{product.summary}</p>
          <p>{product.description}</p>
          <div className="product-buy-row">
            <ProductPurchase product={product} />
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="product-wa-btn"
            >
              <MessageCircle size={17} aria-hidden="true" /> Ask on WhatsApp
            </a>
          </div>
          <div className="product-trust-row">
            <span>
              <FileCheck2 size={15} aria-hidden="true" /> GST invoice
            </span>
            <span>
              <Wrench size={15} aria-hidden="true" /> Installation support
            </span>
            <span>
              <ShieldCheck size={15} aria-hidden="true" /> Service across Kerala
            </span>
            <span>
              <PackageCheck size={15} aria-hidden="true" /> Bulk orders welcome
            </span>
          </div>
          <div className="product-bulk-note">
            <strong>Need multiple units?</strong> 1–4 units: unit price · 5+
            units: project pricing · Panchayats &amp; institutions:{' '}
            <Link href={`/contact?product=${product.slug}`}>request a quote</Link>.
          </div>
        </div>
      </section>
      <section className="shell product-info-grid">
        <div>
          <span className="kicker">Why it works</span>
          <h2>Designed around the application.</h2>
          <ul className="check-list">
            {product.highlights.map((item) => (
              <li key={item}>
                <Check />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="spec-card">
          <span className="kicker">Planning specification</span>
          {product.specifications.map((spec) => (
            <div key={spec.label}>
              <span>{spec.label}</span>
              <strong>{spec.value}</strong>
            </div>
          ))}
          <p>
            Not sure if this suits your road or compound?{' '}
            <a href={waHref} target="_blank" rel="noopener noreferrer">
              Send us the road width or pole height on WhatsApp
            </a>{' '}
            and we&apos;ll help confirm the right model.
          </p>
        </div>
      </section>
      <section className="shell product-similar">
        <header>
          <span className="kicker">Compare similar</span>
          <h2>Other models worth considering</h2>
        </header>
        <div className="product-similar-grid">
          {fallbackSimilar.map((item) => (
            <Link
              key={item.slug}
              href={`/products/${item.slug}`}
              className="product-similar-card"
            >
              <div className="product-similar-media">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 760px) 100vw, 33vw"
                />
              </div>
              <div className="product-similar-body">
                <span>{item.category}</span>
                <h3>{item.name}</h3>
                <div>
                  <strong>{formatPrice(item.price)}</strong>
                  <small>
                    View <ArrowUpRight size={13} aria-hidden="true" />
                  </small>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="shell applications">
        <span className="kicker">Ideal applications</span>
        <div>
          {product.applications.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>
    </main>
  );
}
