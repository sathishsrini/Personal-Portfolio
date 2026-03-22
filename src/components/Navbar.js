import { BsLinkedin } from 'react-icons/bs';
import { AiTwotoneMail } from 'react-icons/ai';
import { VscFile } from 'react-icons/vsc';

export default function Navbar() {
	return (
		<>
			<div className='flex justify-between w-full bg-black h-full py-3 min-h-[56] pt-16 px-20'>
				{/* left side bar */}
				<div className='flex items-center '>
					<button
						className='
                        bg-[#08CB00] text-black font-bold
                        rounded-xl px-3 py-1.5
                        text-sm sm:text-base        /* responsive font size */
                        hover:bg-[#06a800]
                        transition-colors duration-200
                        flex items-center justify-center
                        whitespace-nowrap            /* never wraps to 2 lines */
                    '
					>
						S{/* ← replace with your initials or brand name */}
					</button>
				</div>
				{/*right side bar  */}
				<div className='w-[80%] h-full flex justify-end gap-3 items-center'>
					<button className='bg-[#08CB00] rounded-4xl justify-center p-1 w-10 h-10 items-center flex'>
						<BsLinkedin size={24} />
					</button>
					<button className='bg-[#08CB00] rounded-4xl justify-center p-1 w-10 h-10 items-center flex'>
						<AiTwotoneMail size={24} />
					</button>
					<button className='bg-[#08CB00] rounded-4xl justify-center p-1 w-10 h-10 items-center flex'>
						<VscFile size={24} />
					</button>
				</div>
			</div>
		</>
	);
}
