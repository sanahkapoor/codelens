import Image from "next/image";
import { cn } from "@repowise-dev/ui/lib/cn";

/**
 * Theme-aware brand mark for CodeLens AI.
 * Light mode: purple-stroke lens icon.
 * Dark mode: amber-stroke lens icon.
 * Both render simultaneously; CSS `.dark` class controls visibility for instant switching.
 */
export function BrandLogo({
  size = 28,
  className,
}: {
  size?: number;
  className?: string;
}) {
  const shared = cn(
    "shrink-0 drop-shadow-[0_0_8px_rgba(124,58,237,0.35)]",
    className,
  );
  return (
    <>
      {/* Light mode: purple strokes */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/codelens-logo-light.svg"
        alt="CodeLens AI"
        width={size}
        height={size}
        className={cn(shared, "dark:hidden")}
      />
      {/* Dark mode: amber strokes */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/codelens-logo-dark.svg"
        alt=""
        aria-hidden
        width={size}
        height={size}
        className={cn(shared, "hidden dark:block")}
      />
    </>
  );
}
