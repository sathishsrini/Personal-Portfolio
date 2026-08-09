import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Inter } from 'next/font/google';
import './globals.css';
import Navbar from '../components/Navbar';
import Home from '../components/Home';
import AboutMe from '../components/AboutMe';
import Technologies from '../components/Technologies';
import Projects from '../components/Projects';
import Courses from '../components/Courses';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
});

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
});

const inter = Inter({
	subsets: ['latin'],
	variable: '--font-inter',
});

export const metadata: Metadata = {
	title: 'Sathish S | Java Full Stack Developer',
	description:
		'Portfolio of Sathish S, a Java Full Stack Developer specializing in Spring Boot, REST APIs, and secure enterprise applications.',
	icons: { icon: './favicon.svg' },
	openGraph: {
		title: 'Sathish S | Java Full Stack Developer',
		description:
			'Portfolio of Sathish S, a Java Full Stack Developer specializing in Spring Boot, REST APIs, and secure enterprise applications.',
		type: 'website',
	},
};

export const viewport: Viewport = {
	themeColor: '#000000',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='en'>
			<body
				className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} antialiased`}
				suppressHydrationWarning={true}
			>
				<div className='overflow-x-hidden relative'>
					<div className='fixed inset-0 -z-10 w-full h-full [background:radial-gradient(125%_125%_at_50%_10%,#000_45%,#14532d_85%,#08cb00_120%)]'></div>

					<Navbar />
					<main>
						<Home />
						<AboutMe />
						<Technologies />
						<Projects />
						<Courses />
						<Contact />
						{children}
					</main>
					<Footer />
				</div>
			</body>
		</html>
	);
}
