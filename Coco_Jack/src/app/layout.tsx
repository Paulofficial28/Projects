import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
    title: 'Coco Jack | Premium Chocolate Jackfruit Powder Mix',
    description: '100% natural chocolate jackfruit powder mix. Tropical fusion of rich cocoa and exotic jackfruit. Perfect for milk, smoothies, desserts, and more.',
    keywords: ['chocolate jackfruit', 'jackfruit powder', 'tropical chocolate', 'healthy chocolate', 'cocojack'],
    icons: {
        icon: '/images/logo.png',
        shortcut: '/images/logo.png',
        apple: '/images/logo.png',
    },
    openGraph: {
        title: 'Coco Jack | Premium Chocolate Jackfruit Powder Mix',
        description: '100% natural chocolate jackfruit powder mix. Tropical fusion of rich cocoa and exotic jackfruit.',
        type: 'website',
        images: ['/images/logo.png'],
    },
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body className="antialiased">
                {children}
            </body>
        </html>
    )
}
