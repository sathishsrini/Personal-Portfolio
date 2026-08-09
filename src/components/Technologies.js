'use client';
import { motion } from 'framer-motion';
import {
	FaJava,
	FaPython,
	FaNodeJs,
	FaReact,
	FaGithub,
} from 'react-icons/fa';
import {
	SiSpringboot,
	SiDotnet,
	SiNextdotjs,
	SiBootstrap,
	SiTailwindcss,
	SiExpress,
	SiMysql,
	SiPostgresql,
} from 'react-icons/si';
import { FiDatabase } from 'react-icons/fi';
import SectionHeading from '../components/SectionHeading';

const technologies = [
	{ name: 'Java', icon: <FaJava />, color: 'text-orange-500' },
	{ name: 'Spring Boot', icon: <SiSpringboot />, color: 'text-green-500' },
	{ name: 'Python', icon: <FaPython />, color: 'text-yellow-400' },
	{ name: '.NET', icon: <SiDotnet />, color: 'text-purple-500' },
	{ name: 'Node.js', icon: <FaNodeJs />, color: 'text-green-600' },
	{ name: 'Next.js', icon: <SiNextdotjs />, color: 'text-white' },
	{ name: 'React', icon: <FaReact />, color: 'text-cyan-400' },
	{ name: 'Express', icon: <SiExpress />, color: 'text-gray-300' },
	{ name: 'MySQL', icon: <SiMysql />, color: 'text-blue-500' },
	{ name: 'PostgreSQL', icon: <SiPostgresql />, color: 'text-sky-500' },
	{ name: 'SQL Server', icon: <FiDatabase />, color: 'text-red-500' },
	{ name: 'Bootstrap', icon: <SiBootstrap />, color: 'text-purple-600' },
	{ name: 'Tailwind CSS', icon: <SiTailwindcss />, color: 'text-cyan-400' },
	{ name: 'Git & GitHub', icon: <FaGithub />, color: 'text-white' },
];

export default function Technologies() {
	return (
		<section id='technologies' className='scroll-mt-24 px-6 md:px-16 py-16 md:py-24'>
			<SectionHeading
				title='Technologies'
				subtitle='The tools and technologies I use to build and ship software.'
			/>

			<motion.div
				className='mx-auto grid max-w-6xl grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'
				initial='initial'
				whileInView='animate'
				viewport={{ once: true, amount: 0.2 }}
				variants={{
					animate: { transition: { staggerChildren: 0.05 } },
				}}
			>
				{technologies.map((tech) => (
					<motion.div
						key={tech.name}
						variants={{
							initial: { opacity: 0, y: 20 },
							animate: { opacity: 1, y: 0 },
						}}
						whileHover={{ y: -6 }}
						className='group flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-colors hover:border-green-400/40 hover:bg-white/10'
					>
						<div
							className={`text-4xl ${tech.color} transition-transform group-hover:scale-110`}
						>
							{tech.icon}
						</div>
						<span className='text-sm text-gray-300'>{tech.name}</span>
					</motion.div>
				))}
			</motion.div>
		</section>
	);
}
