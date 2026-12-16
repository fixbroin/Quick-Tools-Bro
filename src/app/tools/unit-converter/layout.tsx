import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: 'Free Online Unit Converter - Convert Length, Mass, Temp & More',
    description: 'A comprehensive unit converter for length, mass, temperature, volume, speed, and more. Easily convert between various metric and imperial units of measurement.',
    keywords: ['unit converter', 'measurement converter', 'metric to imperial', 'length converter', 'mass converter', 'temperature converter', 'online tool'],
    path: '/tools/unit-converter',
});

export default function UnitConverterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
