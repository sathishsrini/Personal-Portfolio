'use client';
import { motion } from 'framer-motion';
import { FaJava, FaPython, FaNodeJs } from 'react-icons/fa';
import {
	SiSpringboot,
	SiDotnet,
	SiNextdotjs,
	SiMicrosoftsqlserver,
	SiBootstrap,
	SiTailwindcss,
	SiExpress,
} from 'react-icons/si';

import { SiMysql } from 'react-icons/si';

const iconVariants = (duration) => ({
	initial: { y: -10 },
	animate: {
		y: [10, -10],
		transition: {
			duration: duration,
			ease: 'linear',
			repeat: Infinity,
			repeatType: 'reverse',
		},
	},
});

export default function Technologies() {
	return (
		<div className='w-full py-8 text-white px-6 md:px-10 md:py-16'>
			<h2 className='text-3xl font-bold text-center mb-10'>Technologies</h2>

			<motion.div
				className='flex flex-wrap justify-center gap-10 text-6xl'
				initial='initial'
				whileInView='animate'
				viewport={{ once: true }}
			>
				<motion.div variants={iconVariants(2)}>
					<FaJava className='text-orange-500' />
				</motion.div>

				<motion.div variants={iconVariants(2.5)}>
					<SiSpringboot className='text-green-500' />
				</motion.div>

				<motion.div variants={iconVariants(2.2)}>
					<FaPython className='text-yellow-400' />
				</motion.div>

				<motion.div variants={iconVariants(2.3)}>
					<SiDotnet className='text-purple-500' />
				</motion.div>

				<motion.div variants={iconVariants(2)}>
					<SiNextdotjs className='text-white' />
				</motion.div>

				<motion.div variants={iconVariants(2.4)}>
					<SiMysql />
					{/* <SiMicrosoftsqlserver className='text-red-500' /> */}
				</motion.div>

				<motion.div variants={iconVariants(2.1)}>
					<SiBootstrap className='text-purple-600' />
				</motion.div>

				<motion.div variants={iconVariants(2.2)}>
					<SiTailwindcss className='text-cyan-400' />
				</motion.div>

				<motion.div variants={iconVariants(2.3)}>
					<SiExpress className='text-gray-300' />
				</motion.div>

				<motion.div variants={iconVariants(2)}>
					<FaNodeJs className='text-green-600' />
				</motion.div>
			</motion.div>
		</div>
	);
}
