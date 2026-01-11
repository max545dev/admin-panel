import Account from './Account/Account'
import SearchPanel from './SearchPanel/SearchPanel'
import { motion } from 'motion/react'

const Header = () => {
	return (
		<motion.div 
			initial={{ y: -20, opacity: 0 }}
			animate={{ y: 0, opacity: 1 }}
			transition={{ duration: 0.5, ease: 'easeOut' }}
			className='flex'>
			<div>
				<SearchPanel />
			</div>
			<div>
				<Account/>
			</div>
		</motion.div>
	)
}

export default Header
