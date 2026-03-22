'use client';
import Image from 'next/image';
import pic from '../../public/assets/picBg.png';
import { container } from '../components/Home';
import { motion } from 'framer-motion';

export default function AboutMe() {
	return (
		<>
			<div className='flex justify-center'>
				<h2 className='text-4xl text-white text-center'>
					About <span className='text-gray-500'>Me</span>
				</h2>
			</div>
			<div className='h-full w-full p-2 gap-3 flex flex-col-reverse md:flex-row px-20 py-8'>
				<motion.div
					variants={container(0)}
					initial='hidden'
					whileInView='visible'
					viewport={{ once: false }}
					className='relative w-full h-[300px] md:h-[550px] lg:h-[650px]'
				>
					<Image src={pic} alt='Pic' className='object-contain' fill priority />
				</motion.div>
				<motion.div
					variants={container(0, 100)}
					initial='hidden'
					whileInView='visible'
					viewport={{ once: false }}
					className='w-full h-full pr-16 flex justify-center pt-24 px-8'
				>
					<h4 className='mt-4 justify-center leading-relaxed text-white'>
						Hi, I’m Sathish S, a Software Developer based in Chennai. I
						specialize in backend development, REST APIs, and secure application
						design. Currently, I work as a Junior Software Developer, building
						enterprise tools and improving system architecture. I have
						experience with Java, Spring Boot, Python, SQL, React.js, and .NET
						MAUI. My work includes implementing JWT authentication, RBAC, CSRF
						protection, and restructuring systems with 700+ APIs. I enjoy
						solving complex problems and building scalable, reliable software.
						I’m passionate about learning new technologies and improving my
						engineering skills. My goal is to contribute to impactful backend
						and cloud-based applications.
					</h4>
				</motion.div>
			</div>
		</>
	);
}
