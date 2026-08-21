import OpenGraphImage from './opengraph-image';

export const alt = 'Tausif Ansari | Full Stack Developer Portfolio';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';
export const runtime = 'nodejs';

export default function TwitterImage() {
  return OpenGraphImage();
}
