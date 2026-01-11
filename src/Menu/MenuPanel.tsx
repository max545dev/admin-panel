import { BookOpenText, LogOut } from 'lucide-react'
import { useState } from 'react'
import { MenuData } from './menu.data'
import { motion } from 'motion/react'

const MenuPanel = () => {
	const [activeUrl, setActiveUrl] = useState('/dashboard')

	return (
		<motion.div 
			initial={{ x: -20, opacity: 0 }}
			animate={{ x: 0, opacity: 1 }}
			transition={{ duration: 0.5, ease: 'easeOut' }}
			className='pt-4'>
			<div className='w-55 h-174.5 bg-white  flex flex-col rounded-lg ml-4'>
				<div className='flex items-center pl-5.5 gap-2'>
					<BookOpenText className='text-[#4D50D2]' />
					<h1 className='text-lg font-medium text-gray-800 py-6'>
						<span className='uppercase font-bold'>Mentor</span> Admin
					</h1>
				</div>
				{MenuData.map(item => {
					const Icon = item.icon
					const isActive = activeUrl === item.url
					return (
						<div>
							<a
								key={item.url}
								href={item.url}
								onClick={e => {
									e.preventDefault()
									setActiveUrl(item.url)
								}}
								className={`w-50 flex items-center gap-3 pl-3 mx-2 py-3 rounded-r-lg
            transition-colors duration-300 border-l-3 hover:bg-[#f5f5f5] ${
							isActive ? 'bg-[#F1F1FE]  border-l-[#4D50D2]' : ' border-transparent'
						}`}
							>
								{Icon && (
									<Icon
										size={20}
										className={isActive ? 'text-[#4D50D2]' : ''}
									/>
								)}
								<p className={`${isActive ? 'text-[#4D50D2]' : ''}`}>
									{item.name}
								</p>
							</a>
						</div>
					)
				})}
				<div>
					<a
						href='#'
						className='flex items-center gap-3 pl-5 mt-73 text-red-600'
					>
						<LogOut size={20} className='text-red-600'/>
						Log Out
					</a>
				</div>
			</div>
		</motion.div>
	)
}

export default MenuPanel
