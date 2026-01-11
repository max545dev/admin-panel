import {
	Bar,
	BarChart,
	CartesianGrid,
	Line,
	LineChart,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from 'recharts'
import { motion } from 'motion/react'

const userGrowthData = [
	{ month: 'Jan', newSignIn: 30000, subscribers: 15000 },
	{ month: 'Feb', newSignIn: 35000, subscribers: 20000 },
	{ month: 'Mar', newSignIn: 28000, subscribers: 22000 },
	{ month: 'Apr', newSignIn: 32000, subscribers: 18000 },
	{ month: 'May', newSignIn: 40000, subscribers: 28000 },
	{ month: 'Jun', newSignIn: 38000, subscribers: 18000 },
]

const revenueData = [
	{ month: 'Jan', revenue: 2000 },
	{ month: 'Feb', revenue: 8000 },
	{ month: 'Mar', revenue: 15000 },
	{ month: 'Apr', revenue: 13000 },
	{ month: 'May', revenue: 20000 },
	{ month: 'Jun', revenue: 23000 },
	{ month: 'Jul', revenue: 18000 },
	{ month: 'Aug', revenue: 25000 },
	{ month: 'Sep', revenue: 28000 },
]

const Graphs = () => {
	return (
		<div className='flex items-center gap-5 pt-7 pl-7'>
			<motion.div 
				initial={{ scale: 0.5, opacity: 0 }}
				animate={{ scale: 1, opacity: 1 }}
				transition={{ duration: 0.6, ease: 'easeOut' }}
				className='bg-white rounded-lg'>
				<div className='pt-2 pl-10 pb-5'>
					<div className='flex items-center gap-53'>
						<div>
							<h1 className='font-semibold text-lg'>User Growth</h1>
						</div>
						<div className='flex items-center gap-5'>
							<div className='flex items-center gap-2'>
								<div className='w-2 h-2 bg-[#0260FF] rounded-full'></div>
								<p className='font-medium text-base'>New Sign In</p>
							</div>
							<div className='flex items-center gap-2'>
								<div className='w-2 h-2 bg-[#3DFBC9] rounded-full'></div>
								<p className='font-medium text-base'>Subscribers</p>
							</div>
						</div>
					</div>
					<div>
						<p className='font-medium text-sm text-[#969698]'>2023-2024</p>
					</div>
				</div>
				<div className='w-155'>
					<ResponsiveContainer width={580} height={225}>
					<BarChart data={userGrowthData}>
						<CartesianGrid strokeDasharray='3 3' stroke='#f0f0f0' />
						<XAxis
							dataKey='month'
							tick={{ fill: '#9ca3af', fontSize: 12 }}
							axisLine={{ stroke: '#e5e7eb' }}
						/>
						<YAxis
							tick={{ fill: '#9ca3af', fontSize: 12 }}
							axisLine={{ stroke: '#e5e7eb' }}
							tickFormatter={value => `${value / 1000}K`}
						/>
						<Tooltip
							contentStyle={{
								backgroundColor: '#fff',
								border: '1px solid #e5e7eb',
								borderRadius: '8px',
							}}
							formatter={value => value?.toLocaleString() ?? 'N/A'}
						/>
						<Bar dataKey='newSignIn' fill='#0260FF' radius={[4, 4, 0, 0]} />
						<Bar dataKey='subscribers' fill='#3DFBC9' radius={[4, 4, 0, 0]} />
					</BarChart>
				</ResponsiveContainer>
				</div>
			</motion.div>

			<motion.div 
				initial={{ scale: 0.5, opacity: 0 }}
				animate={{ scale: 1, opacity: 1 }}
				transition={{ duration: 0.8, ease: 'easeOut' }}
				className='bg-white rounded-lg'>
				<div>
					<div className='pt-2 pl-10 pb-5'>
						<h1 className='font-semibold text-lg'>
							Revenue Summary From Subscribers
						</h1>
					</div>
				</div>
				<div className='w-155'>
					<ResponsiveContainer width={580} height={248}>
						<LineChart data={revenueData}>
							<CartesianGrid strokeDasharray='3 3' stroke='#f0f0f0' />
							<XAxis
								dataKey='month'
								tick={{ fill: '#9ca3af', fontSize: 12 }}
								axisLine={{ stroke: '#e5e7eb' }}
							/>
							<YAxis
								tick={{ fill: '#9ca3af', fontSize: 12 }}
								axisLine={{ stroke: '#e5e7eb' }}
								tickFormatter={value => `${value / 1000}K`}
							/>
							<Tooltip
								contentStyle={{
									backgroundColor: '#fff',
									border: '1px solid #e5e7eb',
									borderRadius: '8px',
								}}
								formatter={value => `${Number(value).toLocaleString()}`}
							/>
							<Line
								type='monotone'
								dataKey='revenue'
								stroke='#ec4899'
								strokeWidth={3}
								dot={{ fill: '#ec4899', r: 5 }}
								activeDot={{ r: 7 }}
							/>
						</LineChart>
					</ResponsiveContainer>
				</div>
			</motion.div>
		</div>
	)
}

export default Graphs
