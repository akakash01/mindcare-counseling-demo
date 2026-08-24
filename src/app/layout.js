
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
  title: 'MindCare – Mental Wellness Counseling',
  description:
    'Talk with professional counselors at MindCare – your personal mental wellness partner. Affordable one-on-one counseling and a safe space to express yourself freely. No judgment. No labels. Just relief. Perfect for students and young adults seeking emotional support.',
  icons: {
    icon: '#',
    shortcut: '#',
    apple: '#',
    other: [
      { rel: 'icon', url: '#', sizes: '96x96' },
      { rel: 'icon', url: '/vercel.svg', type: 'image/svg+xml' },
    ],
  },
  keywords: [
    'mental health',
    'online counseling',
    'student mental wellness',
    'therapy for students',
    'MindCare counseling',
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
    { name: 'MindCare Team', url: '#' }, // use your actual URL
  ],
  creator: 'MindCare Team',
  publisher: 'MindCare',
  openGraph: {
    title: 'MindCare – Mental Wellness Counseling',
    description:
      'MindCare offers affordable, judgment-free one-on-one counseling. Connect with professional counselors for your mental well-being.',
    url: '#',
    siteName: 'MindCare',
    images: [
      {
        url: '', // Replace with your actual OG image path
        width: 1200,
        height: 630,
        alt: 'MindCare – Online Mental Wellness Counseling',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  // twitter: {
  //   card: 'summary_large_image',
  //   title: 'MindCare – Mental Wellness Counseling',
  //   description:
  //     'Affordable one-on-one therapy. Talk with certified counselors in a student-friendly, judgment-free space.',
  //   creator: '@MindCareOfficial', // Replace with your actual Twitter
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
