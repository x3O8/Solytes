import Link from '@/components/site-link';
import Image from '@/components/optimized-image';

export function SiteLogo({
  inverse = false,
  className = '',
  variant = 'navbar',
}: {
  inverse?: boolean;
  className?: string;
  variant?: 'navbar' | 'footer';
}) {
  const isFooterMark = variant === 'footer';

  return (
    <Link
      href="/"
      className={`site-logo ${isFooterMark ? 'footer-logo' : 'navbar-logo'} ${inverse ? 'inverse' : ''} ${className}`}
      aria-label="Solytes home"
    >
      <Image
        src="/solytes_logo.png"
        alt=""
        width={1825}
        height={327}
        sizes="240px"
      />
    </Link>
  );
}
