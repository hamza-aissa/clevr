import Image from 'next/image';

// Photos (jpg, webp, png) are resized by Next.js to the size they are displayed at,
// instead of sending the 1400-1600 px originals to every visitor.
// SVG logos and external URLs are passed through unchanged.
export default function ResponsiveImage({ src, sizes, width = 640, height = 426, ...props }) {
  if (!src || /\.svg($|\?)/i.test(src) || /^(https?:)?\/\//i.test(src)) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} width={width} height={height} {...props} />;
  }
  return <Image src={src} sizes={sizes} width={width} height={height} {...props} />;
}
