'use client';
import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import { CONTACT } from '../constants/content';
import { BsLinkedin } from 'react-icons/bs';
import { AiTwotoneMail } from 'react-icons/ai';
import { FiMapPin, FiPhone } from 'react-icons/fi';
import SectionHeading from '../components/SectionHeading';

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

function Contact() {
	const [status, setStatus] = useState('idle'); // idle | sending | success | error

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
			setStatus('error');
			return;
		}

		setStatus('sending');
		const formData = new FormData(e.target);
		try {
			await emailjs.send(
				SERVICE_ID,
				TEMPLATE_ID,
				{
					from_name: formData.get('name'),
					from_email: formData.get('email'),
					reply_to: formData.get('email'),
					message: formData.get('message'),
				},
				{ publicKey: PUBLIC_KEY }
			);
			setStatus('success');
			e.target.reset();
		} catch (err) {
			console.error('EmailJS error:', err);
			setStatus('error');
		}
	};

	const inputClass =
		'w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-green-400/60 focus:bg-white/10';

	return (
		<section id='contact' className='scroll-mt-24 px-6 md:px-16 py-16 md:py-24'>
			<SectionHeading
				title='Get in Touch'
				subtitle='Have a project in mind or just want to say hi? My inbox is always open.'
			/>

			<div className='mx-auto grid max-w-6xl gap-10 md:grid-cols-2'>
				<motion.div
					initial={{ opacity: 0, y: 40 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.2 }}
					transition={{ duration: 0.5 }}
					className='space-y-6 text-white'
				>
					<div className='flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur'>
						<FiMapPin className='mt-1 shrink-0 text-green-400' size={20} />
						<div>
							<h4 className='font-semibold'>Location</h4>
							<p className='mt-1 text-sm text-gray-400'>{CONTACT.address}</p>
						</div>
					</div>

					<a
						href={`tel:${CONTACT.phoneNo.replace(/\s/g, '')}`}
						className='flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition hover:border-green-400/40'
					>
						<FiPhone className='mt-1 shrink-0 text-green-400' size={20} />
						<div>
							<h4 className='font-semibold'>Phone</h4>
							<p className='mt-1 text-sm text-gray-400'>{CONTACT.phoneNo}</p>
						</div>
					</a>

					<a
						href={`mailto:${CONTACT.email}`}
						className='flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition hover:border-green-400/40'
					>
						<AiTwotoneMail className='mt-1 shrink-0 text-green-400' size={20} />
						<div>
							<h4 className='font-semibold'>Email</h4>
							<p className='mt-1 text-sm text-gray-400'>{CONTACT.email}</p>
						</div>
					</a>

					<a
						href='https://www.linkedin.com/in/sathishspringbootdeveloper/'
						target='_blank'
						rel='noopener noreferrer'
						className='flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition hover:border-green-400/40'
					>
						<BsLinkedin className='mt-1 shrink-0 text-green-400' size={20} />
						<div>
							<h4 className='font-semibold'>LinkedIn</h4>
							<p className='mt-1 text-sm text-gray-400'>
								Let&apos;s connect professionally
							</p>
						</div>
					</a>
				</motion.div>

				<motion.form
					onSubmit={handleSubmit}
					initial={{ opacity: 0, y: 40 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.2 }}
					transition={{ duration: 0.5, delay: 0.1 }}
					className='rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur space-y-4'
				>
					<div className='grid gap-4 sm:grid-cols-2'>
						<input
							name='name'
							type='text'
							required
							placeholder='Your name'
							className={inputClass}
						/>
						<input
							name='email'
							type='email'
							required
							placeholder='Your email'
							className={inputClass}
						/>
					</div>
					<textarea
						name='message'
						required
						rows={5}
						placeholder='Your message'
						className={`${inputClass} resize-none`}
					/>
					<button
						type='submit'
						disabled={status === 'sending'}
						className='w-full rounded-lg bg-[#08CB00] px-6 py-3 font-semibold text-black transition hover:bg-[#06a800] hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60'
					>
						{status === 'sending' ? 'Sending...' : 'Send Message'}
					</button>

					{status === 'success' && (
						<p className='text-center text-sm text-green-400'>
							Thanks! Your message has been sent successfully.
						</p>
					)}
					{status === 'error' && (
						<p className='text-center text-sm text-red-400'>
							Something went wrong. Please try again or email me directly.
						</p>
					)}
				</motion.form>
			</div>
		</section>
	);
}

export default Contact;
