import Image from "next/image";
import type { ImageAsset } from "@/types";
import type { Locale } from "@/i18n/config";
import { PlaceholderArt } from "./placeholder-art";

interface MediaFrameProps {
  asset: ImageAsset;
  locale: Locale;
  variant: "portrait" | "project";
  sizes: string;
  placeholderLabel: string;
  /** True only for the above-the-fold LCP image. */
  priority?: boolean;
  title?: string;
}

/**
 * Renders a real next/image when `asset.src` is configured, otherwise a designed placeholder.
 * The parent owns the box (aspect ratio / height), so swapping in a real image never shifts layout.
 */
export function MediaFrame({ asset, locale, variant, sizes, placeholderLabel, priority = false, title }: MediaFrameProps) {
  const alt = asset.alt[locale];
  if (!asset.src) {
    return <PlaceholderArt variant={variant} alt={alt} label={placeholderLabel} title={title} />;
  }
  return (
    <Image
      src={asset.src}
      alt={alt}
      width={asset.width}
      height={asset.height}
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      className="h-full w-full object-cover"
    />
  );
}
