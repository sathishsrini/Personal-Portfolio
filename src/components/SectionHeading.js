'use client';
import { motion } from 'framer-motion';

export default function SectionHeading({ title, subtitle }) {
	return (
		<motion.div
			initial={{ opacity: 0, y: 30 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.3 }}
			transition={{ duration: 0.6 }}
			className='text-center mb-12'
		>
			<h2 className='text-3xl sm:text-4xl font-bold text-white'>{title}</h2>
			<div className='mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-green-400 to-green-600' />
			{subtitle && (
				<p className='mt-4 text-gray-400 max-w-2xl mx-auto'>{subtitle}</p>
			)}
		</motion.div>
	);
}
