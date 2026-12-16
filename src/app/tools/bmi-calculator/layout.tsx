import { Metadata } from 'next';
import { getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
  title: 'Accurate Online BMI Calculator - Check Your Body Mass Index',
  description: 'Calculate your Body Mass Index (BMI) easily with our free online calculator. Get instant results and clear health advice based on your weight and height.',
  keywords: ['bmi calculator', 'body mass index', 'calculate bmi online', 'weight status', 'health calculator', 'body fat calculator', 'healthy weight'],
  path: '/tools/bmi-calculator',
});

export default function BmiCalculatorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
