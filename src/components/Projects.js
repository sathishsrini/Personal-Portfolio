'use client';
import { PROJECTS } from '../constants/content';
import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';

function Projects() {
	return (
		<section id='projects' className='scroll-mt-24 px-6 md:px-16 py-16 md:py-24'>
			<SectionHeading
				title='Projects'
				subtitle='A selection of things I have built and worked on.'
			/>

			<div className='mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3'>
				{PROJECTS.map((project, index) => (
					<motion.div
						whileInView={{ opacity: 1, y: 0 }}
						initial={{ opacity: 0, y: 40 }}
						viewport={{ once: true, amount: 0.2 }}
						transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
						key={project.title}
						className='group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur transition-colors hover:border-green-400/40'
					>
						<div className='relative h-44 overflow-hidden'>
						<Image
							src={project.image}
							fill
							sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
							alt={project.title}
							priority
							className='object-cover transition-transform duration-500 group-hover:scale-110'
						/>
						</div>

						<div className='flex flex-1 flex-col p-6'>
							<h3 className='text-lg font-semibold text-white'>
								{project.title}
							</h3>
							<p className='mt-3 flex-1 text-sm text-gray-400 leading-relaxed'>
								{project.description}
							</p>

							<div className='mt-4 flex flex-wrap gap-2'>
								{project.technologies.map((tech) => (
									<span
										key={tech}
										className='rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs text-gray-300'
									>
										{tech}
									</span>
								))}
							</div>

							{project.links && (
								<div className='mt-5 flex flex-wrap gap-3'>
									{project.links.map((link) => (
										<a
											key={link.label}
											href={link.href}
											target='_blank'
											rel='noopener noreferrer'
											className='rounded-lg bg-[#08CB00] px-4 py-2 text-sm font-medium text-black transition hover:bg-[#06a800]'
										>
											{link.label}
										</a>
									))}
								</div>
							)}
						</div>
					</motion.div>
				))}
			</div>
		</section>
	);
}

export default Projects;
