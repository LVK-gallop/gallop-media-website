import type { ImageMetadata } from 'astro';

/** `position`: which part stays in view when the image is cropped (CSS object-position). */
export type ImageSlot = { src?: string; alt: string; label: string; position?: string };
export type FilmSlot = { src?: string; poster?: string; captions?: string; label: string };
export type Stat = { prefix?: string; to: number; suffix?: string; caption: string };

export interface ClientLogo {
  name: string;
  logo: ImageMetadata;
  /** Display height in rem, set by eye so wide and tall marks look the same size. */
  height: number;
}
