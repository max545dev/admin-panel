import { ArrowUp, BadgeQuestionMark, Mic, UserRound } from 'lucide-react'
import BtnBoard from '../../ui/BtnBoard/BtnBoard'
import { motion } from 'motion/react'

const InfoBoard = () => {
	return (
		<div className='flex items-center gap-13.5'>
			<motion.div 
				initial={{ scale: 0.5, opacity: 0 }}
				animate={{ scale: 1, opacity: 1 }}
				transition={{ duration: 0.5, ease: 'easeOut' }}
				className='w-103.5 h-37 rounded-lg bg-white'>
				<div className='flex items-center gap-44.5 pt-2 pl-6'>
					<div>
						<p className='text-sm text-[#747474]'>Total Users</p>
						<div className='flex items-center gap-1 pt-1'>
							<p className='font-semibold text-2xl'>1,55,000</p>
							<div className='flex items-center'>
								<span className='text-[#57C6A1] font-semibold text-sm'>
									+2.5%
								</span>
								<ArrowUp className='text-[#747474]' size={15} />
							</div>
						</div>
					</div>
					<UserRound className='text-[#22ADAE]' size={35} />
				</div>
				<div className='flex items-center gap-2 pt-4 pl-6 '>
					<div className=' w-28 h-13 pt-1 pl-1 rounded-lg bg-[#EBF7FF]'>
						<p className='text-sm'>Active users:</p>
						<p className='text-sm font-bold'>37,898</p>
					</div>
					<div className='w-33 h-13 pt-1 pl-1 rounded-lg bg-[#ECFFFE]'>
						<p className='text-sm'>New Signups</p>
						<p className='text-sm font-bold'>83,832</p>
					</div>
					<div className='w-25 h-13 pt-1 pl-1 rounded-lg bg-[#F2F9FB]'>
						<p className='text-sm'>Subscribed:</p>
						<p className='text-sm font-bold'>35%</p>
					</div>
				</div>
			</motion.div>

			<motion.div 
				initial={{ scale: 0.5, opacity: 0 }}
				animate={{ scale: 1, opacity: 1 }}
				transition={{ duration: 0.7, ease: 'easeOut' }}
				className='w-103.5 h-37 rounded-lg bg-white'>
				<div className='flex items-center gap-61.5 pt-2 pl-6'>
					<div>
						<p className='text-sm text-[#747474]'>Total Podcasts</p>
						<div className='flex items-center gap-1 pt-1'>
							<p className='font-semibold text-2xl'>322</p>
						</div>
					</div>
					<Mic className='text-[#E5A49A]' size={35} />
				</div>
				<div className='flex items-center gap-2 pt-4 pl-6 '>
					<div className='  w-27 h-13 pt-1 pl-1 rounded-lg bg-[#FFF6F9]'>
						<p className='text-sm'>Free:</p>
						<p className='text-sm font-bold'>110</p>
					</div>
					<div className='w-33 h-13 pt-1 pl-1 rounded-lg bg-[#FEEAEA]'>
						<p className='text-sm'>Premium</p>
						<p className='text-sm font-bold'>212</p>
					</div>
					<div>
						<BtnBoard />
					</div>
				</div>
			</motion.div>

			<motion.div 
				initial={{ scale: 0.5, opacity: 0 }}
				animate={{ scale: 1, opacity: 1 }}
				transition={{ duration: 0.9, ease: 'easeOut' }}
				className='w-80 h-37 rounded-lg bg-[#E5F0FF]'>
				<div className='flex items-center gap-26 pt-2 pl-6'>
					<div>
						<p className='text-[#747474]font-semibold text-2xl'>
							Total Quizzes
						</p>
					</div>
					<BadgeQuestionMark className='text-[#4482D8]' size={35} />
				</div>
				<div className='flex items-center gap-20 pt-9.5 pl-6 '>
					<div>
						<p className='font-semibold text-4xl'>3,273</p>
					</div>
					<div>
						<BtnBoard />
					</div>
				</div>
			</motion.div>
		</div>
	)
}

export default InfoBoard
