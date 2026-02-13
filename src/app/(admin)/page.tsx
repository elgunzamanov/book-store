import React from "react";
import {
	BookOpen,
	ShoppingBag,
	Users,
	TrendingUp,
	ArrowRight,
	Clock,
	Star,
	Plus,
	Settings,
	HelpCircle,
	User,
	LogOut
} from "lucide-react";

const STATS_DATA = [
	{label: "Total Books", value: "1,284", icon: BookOpen, color: "text-brand-400", bg: "bg-brand-500/10"},
	{label: "Monthly Sales", value: "$ 4,250", icon: ShoppingBag, color: "text-orange-400", bg: "bg-orange-500/10"},
	{label: "Active Readers", value: "856", icon: Users, color: "text-success-400", bg: "bg-success-500/10"},
	{label: "Growth", value: "+12.5%", icon: TrendingUp, color: "text-theme-purple-500", bg: "bg-white/5"},
];

const RECENT_BOOKS = [
	{title: "Les Misérables", author: "Victor Hugo", price: "$ 12.00", rating: 4.8, category: "Classic"},
	{title: "Crime and Punishment", author: "Fyodor Dostoyevsky", price: "$ 15.50", rating: 4.9, category: "Drama"},
	{title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: "$ 9.99", rating: 4.5, category: "Novel"},
	{title: "1984", author: "George Orwell", price: "$ 11.20", rating: 4.7, category: "Dystopian"},
];

const QUICK_MENU = [
	{name: "Store Profile", icon: User},
	{name: "Account Settings", icon: Settings},
	{name: "Help Center", icon: HelpCircle},
];

export default function Dashboard() {
	return (
		<div className="min-h-screen bg-[#101828] p-4 sm:p-6 lg:p-10 font-outfit text-white">
			<div className="max-w-7xl mx-auto space-y-8">
				<header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
					<div>
						<h1 className="text-title-sm font-bold leading-tight">
							Welcome back! 👋
						</h1>
						<p className="text-theme-sm text-gray-400 mt-1">
							Here is the general status of your bookstore for today.
						</p>
					</div>
					
					<div className="flex items-center gap-3">
						<button
							className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2.5 rounded-xl text-theme-sm font-medium text-gray-300 hover:bg-white/10 transition-all shadow-theme-xs">
							<Clock size={18} className="text-gray-400"/>
							Reports
						</button>
						
						<button
							className="flex items-center gap-2 bg-brand-600 px-4 py-2.5 rounded-xl text-theme-sm font-semibold text-white hover:bg-brand-700 transition-all shadow-theme-md">
							<Plus size={18}/>
							Add New Book
						</button>
					</div>
				</header>
				
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
					{STATS_DATA.map((stat, index) => (
						<div
							key={index}
							className="bg-white/5 p-6 rounded-2xl border border-white/10 shadow-theme-sm hover:border-brand-500/30 transition-all group"
						>
							<div className="flex items-center justify-between">
								<div
									className={`${stat.bg} ${stat.color} p-3 rounded-xl transition-transform group-hover:scale-110 duration-300`}>
									<stat.icon size={24}/>
								</div>
								
								<span
									className="text-[10px] font-bold text-success-400 bg-success-500/10 px-2.5 py-1 rounded-full uppercase tracking-widest">
                  			Live
                			</span>
							</div>
							
							<div className="mt-5">
								<p className="text-theme-sm font-medium text-gray-400">{stat.label}</p>
								<h3 className="text-title-sm font-bold text-white mt-1">{stat.value}</h3>
							</div>
						</div>
					))}
				</div>
				
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
					<div className="lg:col-span-2 space-y-6">
						<section className="bg-white/5 rounded-2xl border border-white/10 shadow-theme-sm overflow-hidden">
							<div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
								<h2 className="text-theme-xl font-bold text-white">Recent Additions</h2>
								<button
									className="text-brand-400 text-theme-sm font-bold flex items-center gap-1 hover:gap-2 transition-all">
									View all <ArrowRight size={16}/>
								</button>
							</div>
							
							<div className="divide-y divide-white/5">
								{RECENT_BOOKS.map((book, i) => (
									<div key={i}
										  className="p-5 hover:bg-white/5 transition-colors flex items-center justify-between group cursor-pointer">
										<div className="flex items-center gap-5">
											<div
												className="w-14 h-20 bg-white/5 border border-white/10 rounded-lg flex-shrink-0 flex items-center justify-center text-gray-500 group-hover:text-brand-400 transition-colors shadow-theme-xs">
												<BookOpen size={24}/>
											</div>
											
											<div>
												<h4
													className="text-theme-sm font-bold text-white leading-tight group-hover:text-brand-400 transition-colors">{book.title}</h4>
												<p className="text-theme-xs text-gray-500 mt-1">{book.author} • <span
													className="text-gray-600">{book.category}</span></p>
											</div>
										</div>
										
										<div className="text-right">
											<div className="text-theme-sm font-bold text-white">{book.price}</div>
											<div
												className="flex items-center justify-end gap-1 text-warning-400 text-theme-xs font-bold mt-1">
												<Star size={14} fill="currentColor"/> {book.rating}
											</div>
										</div>
									</div>
								))}
							</div>
						</section>
					</div>
					
					<div className="space-y-6">
						<section
							className="bg-brand-600 rounded-2xl p-8 text-white shadow-theme-xl relative overflow-hidden group">
							<div className="relative z-10">
								<h3 className="text-theme-xl font-bold mb-3">Premium Account</h3>
								<p className="text-brand-100 text-theme-sm mb-6 leading-relaxed opacity-90">
									Upgrade your plan to analyze bookstore statistics more deeply.
								</p>
								
								<button
									className="w-full bg-white text-brand-700 px-5 py-3 rounded-xl text-theme-sm font-bold hover:shadow-theme-md transition-all hover:scale-[1.02] active:scale-95">
									Upgrade Now
								</button>
							</div>
							<div
								className="absolute -right-6 -bottom-6 w-32 h-32 bg-brand-400/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
						</section>
						
						<section className="bg-white/5 rounded-2xl border border-white/10 shadow-theme-sm p-6">
							<h3 className="text-theme-sm font-bold text-white mb-5 flex items-center gap-2">
								Quick Links
							</h3>
							<div className="grid grid-cols-1 gap-2">
								{QUICK_MENU.map((item, index) => (
									<button
										key={index}
										className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-theme-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all group"
									>
										<item.icon size={18} className="text-gray-600 group-hover:text-brand-400"/>
										{item.name}
									</button>
								))}
								
								<div className="pt-2 mt-2 border-t border-white/5">
									<button
										className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-theme-sm font-medium text-error-400 hover:bg-error-500/10 transition-all group">
										<LogOut size={18}/>
										Logout
									</button>
								</div>
							</div>
						</section>
					</div>
				</div>
			</div>
		</div>
	);
}
