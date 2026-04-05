'use client';
import { useState } from 'react';
import { BsLinkedin } from 'react-icons/bs';
import { AiTwotoneMail } from 'react-icons/ai';
import { VscFile } from 'react-icons/vsc';
import { HiMenu, HiX } from 'react-icons/hi';
// import resume from 'D:\AwsPortfolio\portfolio_frontend\public\Sathish_S_Resume.pdf';

export default function Navbar() {
	const [isOpen, setIsOpen] = useState(false);

	const toggleMenu = () => setIsOpen(!isOpen);
	const closeMenu = () => setIsOpen(false);

	const navLinks = [
		{
			href: 'https://www.linkedin.com/in/sathishspringbootdeveloper/',
			icon: <BsLinkedin size={20} />,
			label: 'LinkedIn',
			target: '_blank',
		},
		{
			href: 'mailto:sathishsrini499@gmail.com?subject=Contact%20Request&body=Hi%20there,%20I%20wanted%20to%20reach%20out.',
			icon: <AiTwotoneMail size={20} />,
			label: 'Email',
			target: null,
		},
		{
			href: '/sathish_cv.pdf',
			icon: <VscFile size={20} />,
			label: 'Resume',
			target: '_blank',
			rel: 'noopener noreferrer',
		},
	];

	return (
		<nav className='w-full bg-black/90 backdrop-blur-md text-white fixed top-0 left-0 z-50 border-b border-white/10'>
			<div className='w-full max-w-8xl mx-auto flex justify-between items-center px-6 py-3'>
				{/* Logo */}
				<a
					href='/'
					className='bg-[#08CB00] text-black font-black rounded-lg px-4 py-1 text-xl hover:scale-105 transition-transform'
				>
					S
				</a>

				{/* Desktop Menu */}
				<div className='hidden md:flex items-center gap-6'>
					{navLinks.map((link) => (
						<a
							key={link.label}
							href={link.href}
							target={link.target || undefined}
							className='bg-[#08CB00] w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#06a800] hover:scale-110 transition-all text-black'
						>
							{link.icon}
						</a>
					))}
				</div>

				{/* Mobile Toggle */}
				<button
					className='md:hidden text-white p-2 focus:outline-none'
					onClick={toggleMenu}
					aria-label='Toggle Menu'
				>
					{isOpen ? <HiX size={30} /> : <HiMenu size={30} />}
				</button>
			</div>

			{/* Mobile Menu Dropdown */}
			<div
				className={` top-full left-0 w-full bg-black border-b border-white/10 transition-all duration-300 ease-in-out overflow-hidden md:hidden ${
					isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
				}`}
			>
				<div className='flex flex-col p-4 gap-2'>
					{navLinks.map((link) => (
						<a
							key={link.label}
							href={link.href}
							onClick={closeMenu}
							target={link.target || undefined}
							className='flex items-center gap-4 p-3 rounded-xl hover:bg-white/10 transition-colors'
						>
							<div className='bg-[#08CB00] w-10 h-10 flex items-center justify-center rounded-full text-black'>
								{link.icon}
							</div>
							<span className='text-lg font-medium'>{link.label}</span>
						</a>
					))}
				</div>
			</div>
		</nav>
	);
}
