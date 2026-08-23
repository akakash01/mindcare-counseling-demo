import { AuthProvider } from '../contexts/AuthContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { ThemeProvider } from '../components/theme-provider';
import './globals.css';
import { ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import { Quicksand, Nunito } from "next/font/google";

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700"],
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});


export const metadata = {
  title: 'TrueTalk – Mental Wellness Counseling',
  description:
    'Talk with professional counselors at TrueTalk – your personal mental wellness partner. Affordable one-on-one counseling and a safe space to express yourself freely. No judgment. No labels. Just relief. Perfect for students and young adults seeking emotional support.',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
    other: [
      { rel: 'icon', url: '/favicon-96x96.png', sizes: '96x96' },
      { rel: 'icon', url: '/favicon.svg', type: 'image/svg+xml' },
    ],
  },
  keywords: [
    'mental health',
    'online counseling',
    'student mental wellness',
    'therapy for students',
    'TrueTalk counseling',
    'affordable therapy',
    'mental health support',
    'personal counselor',
    'depression help',
    'anxiety support',
    'talk to therapist',
    'emotional support platform',
    'website for counselors',
  ],
  authors: [
    { name: 'TrueTalk Team', url: 'https://truetalk.co.in' }, // use your actual URL
  ],
  creator: 'TrueTalk Team',
  publisher: 'TrueTalk',
  metadataBase: new URL('https://truetalk.co.in'), // your website URL
  openGraph: {
    title: 'TrueTalk – Mental Wellness Counseling',
    description:
      'TrueTalk offers affordable, judgment-free one-on-one counseling. Connect with professional counselors for your mental well-being.',
    url: 'https://truetalk.co.in',
    siteName: 'TrueTalk',
    images: [
      {
        url: '/truetalk.png', // Replace with your actual OG image path
        width: 1200,
        height: 630,
        alt: 'TrueTalk – Online Mental Wellness Counseling',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  // twitter: {
  //   card: 'summary_large_image',
  //   title: 'TrueTalk – Mental Wellness Counseling',
  //   description:
  //     'Affordable one-on-one therapy. Talk with certified counselors in a student-friendly, judgment-free space.',
  //   creator: '@TrueTalkOfficial', // Replace with your actual Twitter
  //   images: ['/opengraph-image.jpg'], // Same as OG image
  // },
};


export default function RootLayout({ children }) {


  return (
    <html lang="en" className={`${quicksand.variable} ${nunito.variable}`} suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >

          <Header />
          <main>{children}</main>
          <ToastContainer
            position="top-right"
            autoClose={2000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light" />
          <Footer />

        </ThemeProvider>
      </body>
    </html >
  );
}
