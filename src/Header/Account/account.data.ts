import { UserRound, Settings, LogOut, Lock, HelpCircle, Palette } from 'lucide-react'

interface IAccountItem {
	name: string;
	icon?: React.ElementType;
}


export const accountData: IAccountItem[] = [
	{
		name: 'Profile',
		icon: UserRound
	},
	{
		name: 'Appearance',
		icon: Palette
	},
	{
		name: 'Security',
		icon: Lock
	},
	{
		name: 'Settings',
		icon: Settings
	},
	{
		name: 'Help',
		icon: HelpCircle
	},
	{
		name: 'Exit',
		icon: LogOut
	},
]