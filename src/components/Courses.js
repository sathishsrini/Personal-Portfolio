'use client';
import { COURSES } from '../constants/content';
import { motion } from 'framer-motion';

function Courses() {
	return (
		<>
			<div className='border-b border-neutral-900 pb-4 px-4'>
				<motion.h1
					whileInView={{ opacity: 1, y: 0 }}
					initial={{ opacity: 0, y: -100 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 1.5 }}
					className='my-20 text-center text-4xl'
				>
					<h2 className='text-3xl font-bold text-center text-white mb-10'>
						Courses
					</h2>
				</motion.h1>
				<div className='flex flex-wrap justify-center items-center'>
					{COURSES.map((COURSES, index) => (
						<motion.div
							whileInView={{ opacity: 1, x: 0 }}
							initial={{ opacity: 0, x: -100 }}
							transition={{ duration: 0.5 }}
							key={index}
							className='mb-8 flex flex-wrap lg:justify-center w-full lg:w-3/4'
						>
							<div className='w-full lg:w-1/4 flex justify-center lg:justify-start'>
								<img
									src={COURSES.image}
									width={150}
									height={150}
									alt={COURSES.title}
									className='mb-6 rounded'
								/>
							</div>
							<motion.div
								whileInView={{ opacity: 1, x: 0 }}
								initial={{ opacity: 0, x: 100 }}
								transition={{ duration: 0.5 }}
								className='w-full lg:w-3/4'
							>
								<h6 className='mb-2 font-semibold text-center text-green-100 lg:text-left'>
									{COURSES.title}
								</h6>
								<p className='mb-4 text-neutral-400 text-center lg:text-left'>
									{COURSES.description}
								</p>

								<div className='flex flex-wrap justify-center lg:justify-start gap-4 text-green-400'>
									<h6>Issued by: {COURSES.issuedBy}</h6>
									<h6>Date: {COURSES.date}</h6>
								</div>
							</motion.div>
						</motion.div>
					))}
				</div>
			</div>
		</>
	);
}

export default Courses;
