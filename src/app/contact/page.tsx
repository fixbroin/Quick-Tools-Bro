
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { SITE_CONFIG, getMetadata } from '@/lib/config';

export const metadata: Metadata = getMetadata({
    title: `Contact Us`,
    description: `Have a question, feedback, or suggestion? Contact the ${SITE_CONFIG.name} team. We are here to help you with our free online tools.`,
    keywords: ['contact', 'support', 'feedback', 'help', 'inquiry', SITE_CONFIG.name],
    path: '/contact',
});

export default function ContactPage() {
    return (
        <div className="container mx-auto max-w-4xl px-4 py-8">
            <Card>
                <CardHeader>
                    <h1 className="font-headline text-2xl font-semibold leading-none tracking-tight">Contact Us</h1>
                    <CardDescription>We'd love to hear from you.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>If you have any questions, feedback, or inquiries, please don't hesitate to reach out to us.</p>
                    <p>
                        You can email us at: <a href="mailto:djdjapps@gmail.com" className="text-primary hover:underline">djdjapps@gmail.com</a>
                    </p>
                </CardContent>
            </Card>
        </div>
    )
}

