'use client'
import Image from 'next/image'
import profilePic from '../../public/assets/portfolio_new_pic_4.png'
import { motion } from 'framer-motion'

export const fadeUp = (delay) => ({
	hidden: { y: 60, opacity: 0 },
	visible: {
		y: 0,
		opacity: 1,
		transition: {
			duration: 0.6,
			delay: delay,
			type: 'spring',
			stiffness: 80,
		},
	},
})

export default function Home() {
	return (
		<section id='home' className='relative w-full scroll-mt-20'>
			<div className='w-full flex flex-col md:flex-row items-center gap-10 md:gap-14 px-6 sm:px-12 md:px-20 lg:px-24 pt-28 md:pt-36 pb-16 md:pb-24'>
				<motion.div
					variants={fadeUp(0.1)}
					initial='hidden'
					whileInView='visible'
					viewport={{ once: true, amount: 0.2 }}
					className='w-full text-center md:text-left text-white'
				>
					<span className='inline-flex items-center gap-2 rounded-full border border-green-400/30 bg-green-400/10 px-4 py-1.5 text-sm font-medium text-green-300'>
						<span className='relative flex h-2 w-2'>
							<span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75' />
							<span className='relative inline-flex rounded-full h-2 w-2 bg-green-400' />
						</span>
						Exploring new opportunities
					</span>

					<h1 className='mt-6 font-bold text-4xl sm:text-5xl md:text-6xl leading-tight'>
						Hi, I&apos;m{' '}
						<span className='bg-gradient-to-r from-green-300 via-green-400 to-green-500 bg-clip-text text-transparent'>
							Sathish S
						</span>
					</h1>

					<h3 className='mt-3 font-semibold text-xl text-gray-200'>
						Java Backend Developer
					</h3>

					<p className='mt-5 max-w-2xl mx-auto md:mx-0 text-gray-400 leading-relaxed'>
						Passionate backend developer specializing in Java and Spring Boot,
						building secure and scalable systems, optimizing APIs, and
						developing enterprise-grade applications.
					</p>

					<div className='mt-8 flex flex-wrap gap-4 justify-center md:justify-start'>
						<a
							href='#projects'
							className='bg-[#08CB00] hover:bg-[#06a800] text-black font-semibold rounded-lg px-6 py-3 transition-transform hover:scale-105'
						>
							View My Work
						</a>
						<a
							href='/sathish_cv.pdf'
							target='_blank'
							rel='noopener noreferrer'
							className='border border-white/20 hover:border-green-400/60 text-white font-semibold rounded-lg px-6 py-3 transition hover:bg-white/5'
						>
							Download Resume
						</a>
					</div>

					<div className='mt-8 flex flex-wrap gap-2 justify-center md:justify-start'>
						{['Java', 'Spring Boot', 'React', 'Python', 'MySQL'].map((tech) => (
							<span
								key={tech}
								className='rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300'
							>
								{tech}
							</span>
						))}
					</div>
				</motion.div>

				<motion.div
					variants={fadeUp(0.2)}
					initial='hidden'
					whileInView='visible'
					viewport={{ once: true, amount: 0.2 }}
					className='relative shrink-0'
				>
					<div className='absolute inset-0 -z-10 rounded-3xl bg-green-500/25 blur-3xl scale-110' />
					<div className='relative w-52 h-80 sm:w-64 sm:h-96 md:w-72 md:h-[432px] lg:w-80 lg:h-[480px] rounded-3xl overflow-hidden ring-2 ring-white/10 shadow-2xl shadow-green-500/20'>
						<Image
							src={profilePic}
							alt='Sathish S'
							fill
							sizes='(max-width: 768px) 16rem, 20rem'
							className='object-cover'
							priority
						/>
					</div>
				</motion.div>
			</div>
		</section>
	)
}
