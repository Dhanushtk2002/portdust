import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
    title: 'Nim Academy - Student Portal',
    description: 'Access your courses, track progress, and earn certificates — Nim Academy Student Portal',
    icons: {
        icon: '/nim-academy.png',
        apple: '/nim-academy.png',
    },
    manifest: '/manifest.webmanifest',
    themeColor: '#0b1220',
    appleWebApp: {
        capable: true,
        statusBarStyle: 'black-translucent',
        title: 'NimAcademy',
    },
    viewport: {
        width: 'device-width',
        initialScale: 1,
        maximumScale: 1,
        userScalable: false,
    },
}

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <meta name="mobile-web-app-capable" content="yes" />
                <meta name="apple-mobile-web-app-capable" content="yes" />
                <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
                <meta name="apple-mobile-web-app-title" content="NimAcademy" />
                <link rel="apple-touch-icon" href="/nim-academy.png" />
            </head>
            <body className={inter.className}>
                {children}
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
                            if ('serviceWorker' in navigator) {
                                window.addEventListener('load', () => {
                                    navigator.serviceWorker.register('/sw.js')
                                        .then((reg) => console.log('✅ SW registered:', reg.scope))
                                        .catch((err) => console.log('❌ SW registration failed:', err));
                                });
                            }
                        `,
                    }}
                />
            </body>
        </html>
    )
}
