import { MoveUpRight, Plus } from 'lucide-react'

const BtnBoard = () => {
	return (
		<button>
			<div className='w-27.5 h-13 flex items-center rounded-lg bg-black cursor-pointer'>
				<div className='ml-2'>
					<div>
						<Plus size={18} className='text-white'/>
					</div>
					<p className='text-sm text-white'>Add New</p>
				</div>
				<div className='w-8 h-8 rounded-4xl flex items-center justify-center mt-1 ml-2 bg-[#D8D9D5]'>
					<MoveUpRight size={18} />
				</div>
			</div>
		</button>
	)
}

export default BtnBoard
