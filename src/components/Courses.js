'use client';
import { COURSES } from '../constants/content';
import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';

function Courses() {
	return (
		<section id='courses' className='scroll-mt-24 px-6 md:px-16 py-16 md:py-24'>
			<SectionHeading
				title='Courses & Certifications'
				subtitle='Certifications and training that shaped my skills.'
			/>

			<div className='mx-auto grid max-w-6xl gap-6 md:grid-cols-2'>
				{COURSES.map((course, index) => (
					<motion.div
						key={course.title}
						whileInView={{ opacity: 1, y: 0 }}
						initial={{ opacity: 0, y: 40 }}
						viewport={{ once: true, amount: 0.2 }}
						transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
						className='group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-colors hover:border-green-400/40 hover:bg-white/10'
					>
						<div className='flex items-start gap-4'>
							<div className='h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-black/40'>
								<Image
									src={course.image}
									width={64}
									height={64}
									alt={course.title}
									className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-110'
								/>
							</div>
							<div>
								<h3 className='text-lg font-semibold text-white'>
									{course.title}
								</h3>
								<p className='mt-1 text-sm text-green-400'>{course.issuedBy}</p>
							</div>
						</div>

						<p className='mt-4 text-sm text-gray-400 leading-relaxed'>
							{course.description}
						</p>

						<p className='mt-4 text-xs text-gray-500'>{course.date}</p>
					</motion.div>
				))}
			</div>
		</section>
	);
}

export default Courses;
