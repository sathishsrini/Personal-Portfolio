'use client';
import Image from 'next/image';
import pic from '../../public/assets/picBg.png';
import { fadeUp } from '../components/Home';
import { motion } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';

const highlights = [
	'Backend specialist in Java, Spring Boot & REST APIs',
	'Implemented JWT authentication, RBAC & CSRF protection',
	'Restructured systems with 700+ APIs',
	'Improved ERP-to-accounting sync from 30 min to 12 min for 3,000 records via batching & server-side transformation',
	'Building secure, scalable enterprise tools',
];

const stats = [
	{ value: '700+', label: 'APIs' },
	{ value: '5+', label: 'Projects' },
	{ value: '3+', label: 'Certifications' },
];

export default function AboutMe() {
	return (
		<section id='about' className='scroll-mt-24 px-6 md:px-16 py-16 md:py-24'>
			<SectionHeading
				title='About Me'
				subtitle='A quick look at who I am and what I bring to the table.'
			/>

			<div className='mx-auto flex max-w-6xl flex-col-reverse items-center gap-10 md:flex-row'>
				<motion.div
					variants={fadeUp(0)}
					initial='hidden'
					whileInView='visible'
					viewport={{ once: true, amount: 0.2 }}
					className='relative w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 shrink-0'
				>
					<div className='absolute inset-0 rounded-3xl bg-green-500/20 blur-2xl' />
					<Image
						src={pic}
						alt='Sathish S portrait'
						fill
						sizes='(max-width: 768px) 15rem, 20rem'
						priority
						className='rounded-3xl object-cover border border-white/10'
					/>
				</motion.div>

				<motion.div
					variants={fadeUp(0.1)}
					initial='hidden'
					whileInView='visible'
					viewport={{ once: true, amount: 0.2 }}
					className='flex-1 text-white'
				>
					<p className='text-gray-400 leading-relaxed'>
						Hi, I&apos;m Sathish S, a Software Developer based in Chennai. I
						specialize in backend development, REST APIs, and secure application
						design. Currently working as a Junior Software Developer, building
						enterprise tools and improving system architecture. I enjoy solving
						complex problems and building scalable, reliable software.
					</p>

					<ul className='mt-6 space-y-3'>
						{highlights.map((item) => (
							<li key={item} className='flex items-start gap-3 text-gray-300'>
								<FaCheckCircle className='mt-1 shrink-0 text-green-400' />
								<span>{item}</span>
							</li>
						))}
					</ul>

					<div className='mt-8 grid grid-cols-3 gap-4'>
						{stats.map((stat) => (
							<div
								key={stat.label}
								className='rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-center backdrop-blur'
							>
								<div className='text-2xl font-bold text-green-400'>
									{stat.value}
								</div>
								<div className='mt-1 text-xs text-gray-400'>{stat.label}</div>
							</div>
						))}
					</div>
				</motion.div>
			</div>
		</section>
	);
}
