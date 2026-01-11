import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { IPodcasts } from './podcasts.data'

const Podcast = () => {
	const [isShow, setIsShow] = useState(false)
	const [allPodcast, setAllPodcast] = useState(false)
	const initialCount = 4

	const displayedPodcasts = isShow
		? IPodcasts
		: IPodcasts.slice(0, initialCount)
	const hasMore = IPodcasts.length > initialCount

	return (
		<motion.div
			initial={{ scale: 0.5, opacity: 0 }}
			animate={{ scale: 1, opacity: 1 }}
			transition={{ duration: 0.7, ease: 'easeOut' }}
			className='pt-5 pb-2'
		>
			<div className='bg-white w-315  ml-7 rounded-lg'>
				<div
					className='flex items-center justify-between px-4 pt-4 pb-4'
					onClick={() => setAllPodcast(prev => !prev)}
				>
					<h1 className='font-semibold text-lg'>Most Popular Podcasts</h1>
					<div
						className={`cursor-pointer transition-transform duration-300 ${
							allPodcast ? 'rotate-180' : ''
						}`}
					>
						<ChevronDown />
					</div>
				</div>
				<div>
					<AnimatePresence>
						{allPodcast && (
							<motion.div
								initial={{ opacity: 0, scale: 0.98 }}
								animate={{ opacity: 1, scale: 1 }}
								exit={{ opacity: 0, scale: 0.98 }}
								transition={{ duration: 0.2 }}
							>
								<div className='flex items-center text-sm gap-54 pt-6 pl-4 text-[#A8A8A8]'>
									<div>
										<p>Podcast Title</p>
									</div>
									<div>
										<p>Status</p>
									</div>
									<div>
										<p>Total Players</p>
									</div>
									<div>
										<p>Podcaster</p>
									</div>
									<div>
										<p>Actions</p>
									</div>
								</div>
								<div className='divide-y divide-gray-200'>
									<AnimatePresence>
										{displayedPodcasts.map(podcast => (
											<motion.div
												key={podcast.id}
												initial={{ opacity: 0, scale: 0.98 }}
												animate={{ opacity: 1, scale: 1 }}
												exit={{ opacity: 0, scale: 0.98 }}
												transition={{ duration: 0.2 }}
												className='gap-43 grid grid-cols-5 px-4 py-4 items-center hover:bg-gray-50 whitespace-nowrap'
											>
												<div>
													<p className=''>{podcast.title}</p>
												</div>
												<div>
													<p
														className={`inline-flex px-3 py-1 text-sm font-semibold rounded-lg ${
															podcast.status === 'Premium'
																? 'bg-yellow-100 text-yellow-800'
																: 'bg-green-100 text-green-800'
														}`}
													>
														{podcast.status}
													</p>
												</div>
												<div className='font-semibold'>
													{podcast.totalPlayers}
												</div>
												<div className='font-semibold'>{podcast.podcaster}</div>
												<div>
													<button className='cursor-pointer text-[#4D50D2] font-semibold'>
														View
													</button>
												</div>
											</motion.div>
										))}
									</AnimatePresence>
								</div>
								{hasMore && (
									<div className='px-6 py-4 border-t border-gray-200'>
										<button
											onClick={() => setIsShow(!isShow)}
											className='w-full text-[#4D50D2] font-semibold text-sm   rounded-lg transition-colors cursor-pointer'
										>
											{isShow
												? 'Show Less'
												: `Show More(${IPodcasts.length - initialCount})`}
										</button>
									</div>
								)}
							</motion.div>
						)}
					</AnimatePresence>
				</div>
			</div>
		</motion.div>
	)
}

export default Podcast
