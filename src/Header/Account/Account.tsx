import { Bell, ChevronDown, Upload } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { accountData } from './account.data'

const Account = () => {
	const [isOpen, setIsOpen] = useState(false)
	const clickRef = useRef<HTMLDivElement | null>(null)

	useEffect(() => {
		const handleClick = (e: MouseEvent) => {
			if (clickRef.current && !clickRef.current.contains(e.target as Node)) {
				setIsOpen(false)
			}
		}

		document.addEventListener('click', handleClick)

		return () => {
			document.removeEventListener('click', handleClick)
		}
	}, [])

	return (
		<div className='mt-4 pl-108.5' ref={clickRef}>
			<div className='flex items-center gap-5'>
				<button className='flex justify-center items-center text-white cursor-pointer gap-2 w-25 h-10 rounded-lg bg-linear-to-b from-[#C86DD7] to-[#FF9A9E]  hover:from-[#FF9A9E] hover:to-[#C86DD7] transition-colors duration-300'>
					<Upload size={14} />
					<p>Upload</p>
				</button>
				<div className=' h-10 w-10 flex justify-center items-center rounded-lg bg-white cursor-pointer hover:bg-[#f1f1f1] transition-colors duration-300'>
					<Bell />
				</div>
				<div
					className='flex justify-between items-center w-40 h-10 rounded-lg bg-white pl-1 pr-1 cursor-pointer hover:bg-[#f1f1f1] transition-colors duration-300'
					onClick={() => setIsOpen(prev => !prev)}
				>
					<div className='flex items-center gap-2'>
						<div>
							<img src='/profile.png' alt='' className='w-6.5' />
						</div>
						<div>
							<p>D. Rahi</p>
						</div>
					</div>
					<div>
						<ChevronDown
							size={20}
							className={`transition-transform duration-300 ${
								isOpen ? 'rotate-180' : ''
							}`}
						/>
					</div>
				</div>
			</div>
			<AnimatePresence>
				{isOpen && (
					<motion.div
						initial={{ opacity: 0, scale: 0.95, originY: 0 }}
						animate={{ opacity: 1, scale: 1 }}
						exit={{ opacity: 0, scale: 0.95 }}
						transition={{ duration: 0.2, ease: 'easeOut' }}
						className='bg-white w-40 ml-45 mt-2  rounded-lg absolute'
					>
						<div className='py-2 '>
							{accountData.map(item => {
								const isExit = item.name === 'Exit'
								console.log(item.name, isExit)
								return (
									<div key={item.name} className='cursor-pointer'>
										<div className='flex items-center gap-3 ml-2 mr-2 pl-4 rounded-r-lg py-2 hover:bg-[#F1F1FE] hover:border-l-2 hover:border-l-[#4D50D2]'>
											<div>
												{item.icon && (
													<item.icon
														size={18}
														className={isExit ? 'text-red-600' : 'text-black'}
													/>
												)}
											</div>
											<div className={isExit ? 'text-red-600' : 'text-black'}>
												{item.name}
											</div>
										</div>
									</div>
								)
							})}
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	)
}

export default Account
