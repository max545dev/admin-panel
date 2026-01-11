import Graphs from './Graphs/Graphs'
import InfoBoard from './InfoBoard/InfoBoard'
import Podcast from './Podcast/Podcast'
import { motion } from 'motion/react'


const Hero = () => {
	return (
		<div className=''>
			<motion.div 
				initial={{ scale: 0.2, opacity: 0 }}
				animate={{ scale: 1, opacity: 1 }}
				transition={{ duration: 0.5, ease: 'easeOut' }}
				className='mt-6.5'>
				<h1 className='font-semibold text-2xl pt-5 pl-8'>
					Dashboard Overview
				</h1>
			</motion.div>			
			<div className='pt-5 pl-8'>
				<InfoBoard/>
			</div>
			<div>
				<Graphs/>
			</div>
			<div>
				<Podcast/>
			</div>
		</div>
	)
}

export default Hero
