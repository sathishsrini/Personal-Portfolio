'use client';
import Image from 'next/image';
import profilePic from '../../public/assets/portfoliopic.png';
import { motion, transformAxis } from 'framer-motion';

export const container = (delay, scale = -100) => ({
	hidden: { x: scale, opacity: 0 },
	visible: {
		x: 0,
		opacity: 1,
		transition: {
			duration: 0.6,
			delay: delay,
			type: 'spring',
			stiffness: 80,
			// damping: 15,
		},
	},
});

export default function Home() {
	return (
		<>
			<div className='h-full w-full p-2 gap-3 flex flex-col md:flex-row pt-28 md:pt-36 md:px-20 px-8 py-6 md:py-16'>
				<motion.div
					variants={container(0.1)}
					initial='hidden'
					whileInView='visible'
					viewport={{ once: false }}
					className='w-full h-full text-white py-8 md:py-22 '
				>
					<h1 className='font-bold md:text-6xl text-4xl'>Sathish S</h1>

					<h3 className='font-semibold text-xl mt-2'>
						Java Full Stack Developer
					</h3>

					<h4 className='mt-5 text-gray-300 leading-relaxed'>
						Passionate Backend Developer specializing in Java and Spring Boot.
						Currently working as a Junior Software Developer at GGSH & Co LLP,
						where I build secure and scalable systems using Python, .NET MAUI,
						and backend API architectures. I enjoy designing robust backend
						systems, optimizing APIs, and developing enterprise-grade
						applications.
					</h4>
				</motion.div>

				<motion.div
					variants={container(0.1, 100)}
					initial='hidden'
					whileInView='visible'
					viewport={{ once: false, amount: 0.1 }}
					className='relative w-full h-[300px] md:h-[500px] lg:h-[625px]'
				>
					<Image
						src={profilePic}
						alt='Profile pic'
						fill
						className='object-contain'
						priority
					/>
				</motion.div>
			</div>
		</>
	);
}
