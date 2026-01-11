import Header from './Header/Header'
import Hero from './Hero/Hero'
import MenuPanel from './Menu/MenuPanel'

function App() {
	return (
		<>
			<div className='bg-[#F1F7FC] min-h-screen flex overflow-hidden'>
				<div className='sticky top-0 left-0'>
					<MenuPanel/>
				</div>
				<div>
					<Header />
					<Hero />
				</div>
			</div>
		</>
	)
}

export default App
