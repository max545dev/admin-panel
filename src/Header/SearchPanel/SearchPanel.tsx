import { Search } from 'lucide-react'

const SearchPanel = () => {
	return (
		<div className='relative mt-4 ml-8'>
			<Search size={20} className='absolute mt-2.5 ml-2 text-[#7b7b7b]'/>
			<input
				type='text'
				placeholder='Search'
				className='w-120  pl-8 py-2 bg-white  rounded-lg outline-none'
			/>
		</div>
	)
}

export default SearchPanel
