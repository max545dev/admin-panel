import { LayoutDashboard, Mic, UsersRound, CreditCard, CircleFadingPlus, Settings } from "lucide-react";

interface IMenu {
	name: string;
	url: string;
	icon?: React.ElementType;
}

export const MenuData: IMenu[] = [
	{

		name: "Dashboard",
		url: "/dashboard",
		icon: LayoutDashboard
	},
	{
		name: "Manage Podcast",
		url: "/podcast",
		icon: Mic
	},
	{
		name: "Manage Users",
		url: "/users",
		icon: UsersRound
	},
	{
		name: "Subscription",
		url: "/subscription",
		icon: CreditCard
	},
	{
		name: "Content Moderation",
		url: "/content-moderation",
		icon: CircleFadingPlus	
	},
	{ 
		name: "Settings",
		url: "/settings",
		icon: Settings
	}
]