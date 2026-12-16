import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Free Online Color Picker & Harmony Generator',
    description: 'Pick colors online client-side. Convert Hex, RGB, HSL values, generate color harmonies (analogous, triadic) and perform WCAG contrast checks.',
    keywords: ['color picker', 'color palette generator', 'rgb to hex converter', 'wcag contrast checker', 'free design tool'],
    path: '/tools/color-picker',
});

export default function ColorPickerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
