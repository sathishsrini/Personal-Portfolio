'use client';
import { useEffect, useState } from 'react';
import { BsLinkedin } from 'react-icons/bs';
import { AiTwotoneMail } from 'react-icons/ai';
import { VscFile } from 'react-icons/vsc';
import { HiMenu, HiX } from 'react-icons/hi';

const navLinks = [
	{ href: '#home', label: 'Home' },
	{ href: '#about', label: 'About' },
	{ href: '#technologies', label: 'Skills' },
	{ href: '#projects', label: 'Projects' },
	{ href: '#courses', label: 'Courses' },
	{ href: '#contact', label: 'Contact' },
];

const socialLinks = [
	{
		href: 'https://www.linkedin.com/in/sathishspringbootdeveloper/',
		icon: <BsLinkedin size={18} />,
		label: 'LinkedIn',
		target: '_blank',
	},
	{
		href: 'mailto:sathishsrini499@gmail.com',
		icon: <AiTwotoneMail size={18} />,
		label: 'Email',
	},
	{
		href: '/sathish_cv.pdf',
		icon: <VscFile size={18} />,
		label: 'Resume',
		target: '_blank',
	},
];

export default function Navbar() {
	const [isOpen, setIsOpen] = useState(false);
	const [active, setActive] = useState('#home');
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 10);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	useEffect(() => {
		const sections = navLinks
			.map((link) => document.querySelector(link.href))
			.filter(Boolean);

		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) setActive(`#${entry.target.id}`);
				});
			},
			{ rootMargin: '-45% 0px -50% 0px' }
		);

		sections.forEach((section) => observer.observe(section));
		return () => observer.disconnect();
	}, []);

	return (
		<nav
			className={`w-full bg-black/90 backdrop-blur-md text-white fixed top-0 left-0 z-50 transition-shadow border-b ${
				scrolled ? 'border-white/10 shadow-lg shadow-black/40' : 'border-transparent'
			}`}
		>
			<div className='max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 py-3'>
				{/* Logo */}
				<a
					href='#home'
					aria-label='Go to top'
					className='bg-[#08CB00] text-black font-black rounded-lg px-3 py-1 text-lg sm:text-xl hover:scale-105 transition-transform'
				>
					S
				</a>

				{/* Desktop Section Links */}
				<div className='hidden md:flex items-center gap-1'>
					{navLinks.map((link) => (
						<a
							key={link.href}
							href={link.href}
							className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
								active === link.href
									? 'text-[#08CB00]'
									: 'text-gray-300 hover:text-white'
							}`}
						>
							{link.label}
							{active === link.href && (
								<span className='absolute left-3 right-3 -bottom-0.5 h-0.5 rounded-full bg-[#08CB00]' />
							)}
						</a>
					))}
				</div>

				{/* Desktop Social Icons */}
				<div className='hidden lg:flex items-center gap-3'>
					{socialLinks.map((link) => (
						<a
							key={link.label}
							href={link.href}
							target={link.target || undefined}
							rel='noopener noreferrer'
							aria-label={link.label}
							className='bg-white/10 w-9 h-9 flex items-center justify-center rounded-full hover:bg-[#08CB00] hover:text-black hover:scale-110 transition-all text-white'
						>
							{link.icon}
						</a>
					))}
				</div>

				{/* Mobile Toggle */}
				<button
					className='md:hidden p-2 rounded-lg hover:bg-white/10 transition'
					onClick={() => setIsOpen(!isOpen)}
					aria-label='Toggle navigation menu'
					aria-expanded={isOpen}
				>
					{isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
				</button>
			</div>

			{/* Mobile Menu */}
			<div
				className={`md:hidden bg-black border-white/10 transition-all duration-300 ${
					isOpen ? 'max-h-[28rem] opacity-100 border-t' : 'max-h-0 opacity-0'
				} overflow-hidden`}
			>
				<div className='flex flex-col px-4 py-3 gap-1'>
					{navLinks.map((link) => (
						<a
							key={link.href}
							href={link.href}
							onClick={() => setIsOpen(false)}
							className={`flex items-center justify-between p-3 rounded-lg transition ${
								active === link.href
									? 'bg-white/10 text-[#08CB00]'
									: 'hover:bg-white/10 text-gray-200'
							}`}
						>
							<span className='text-base'>{link.label}</span>
						</a>
					))}

					<div className='border-t border-white/10 my-2' />

					<div className='flex items-center justify-center gap-4 py-2'>
						{socialLinks.map((link) => (
							<a
								key={link.label}
								href={link.href}
								target={link.target || undefined}
								rel='noopener noreferrer'
								onClick={() => setIsOpen(false)}
								aria-label={link.label}
								className='bg-white/10 w-10 h-10 flex items-center justify-center rounded-full text-white hover:bg-[#08CB00] hover:text-black transition'
							>
								{link.icon}
							</a>
						))}
					</div>
				</div>
			</div>
		</nav>
	);
}
