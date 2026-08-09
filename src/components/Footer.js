import { BsLinkedin, BsGithub } from 'react-icons/bs';
import { AiTwotoneMail } from 'react-icons/ai';
import { HiArrowUp } from 'react-icons/hi';

const socials = [
	{
		href: 'https://www.linkedin.com/in/sathishsbdeveloper/',
		icon: <BsLinkedin size={18} />,
		label: 'LinkedIn',
	},
	{
		href: 'mailto:sathish22.sb@gmail.com',
		icon: <AiTwotoneMail size={18} />,
		label: 'Email',
	},
	{
		href: 'https://github.com/sathishsrini',
		icon: <BsGithub size={18} />,
		label: 'GitHub',
	},
];

export default function Footer() {
	return (
		<footer className='border-t border-white/10 py-8'>
			<div className='mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row'>
				<p className='text-sm text-gray-500'>
					© {new Date().getFullYear()} Sathish S. All rights reserved.
				</p>

				<div className='flex items-center gap-3'>
					{socials.map((social) => (
						<a
							key={social.label}
							href={social.href}
							target='_blank'
							rel='noopener noreferrer'
							aria-label={social.label}
							className='bg-white/10 w-9 h-9 flex items-center justify-center rounded-full text-gray-300 transition hover:bg-[#08CB00] hover:text-black hover:scale-110'
						>
							{social.icon}
						</a>
					))}
				</div>

				<a
					href='#home'
					className='flex items-center gap-1 text-sm text-gray-400 transition hover:text-green-400'
				>
					Back to top
					<HiArrowUp size={16} />
				</a>
			</div>
		</footer>
	);
}
