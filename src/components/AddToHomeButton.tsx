import { Smartphone } from 'lucide-react';

interface AddToHomeButtonProps {
  onClick: () => void;
  /** hero = on the dark first screen, band = on the cream band above the footer. */
  variant?: 'hero' | 'band';
  className?: string;
}

const BASE_CLASSES =
  'inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold whitespace-nowrap transition-colors sm:text-[15px]';

const VARIANT_CLASSES: Record<NonNullable<AddToHomeButtonProps['variant']>, string> = {
  hero:
    'bg-[var(--color-gold-soft)] text-[var(--color-pine-deep)] hover:bg-[#f3e6c8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold-soft)]',
  band:
    'bg-[var(--color-berry)] text-white hover:bg-[var(--color-berry-dark)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-berry)]',
};

export function AddToHomeButton({ onClick, variant = 'band', className = '' }: AddToHomeButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`.trim()}
    >
      <Smartphone className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
      <span>홈화면에 바로가기 추가</span>
    </button>
  );
}
