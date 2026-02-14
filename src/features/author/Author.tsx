import React from 'react';
import {
	User as AuthorIcon,
	BadgeCheck,
	Calendar,
	MoreVertical,
	ArrowLeft,
	BookOpen,
	MapPin,
	History,
	Quote,
	LucideIcon
} from 'lucide-react';
import {useAuthorContext} from "@/context/AuthorContext";
import Link from "next/link";
import {useRouter} from "next/navigation";

interface InfoBlockProps {
	label: string;
	value: string | null;
	icon: LucideIcon;
}

const InfoBlock: React.FC<InfoBlockProps> = ({ label, value, icon: Icon }) => (
	<div className="flex items-center gap-4 p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
		<div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center shrink-0">
			<Icon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
		</div>
		<div className="flex flex-col">
			<span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</span>
			<span className="text-sm font-bold text-slate-700 dark:text-slate-200">{value || "Not specified"}</span>
		</div>
	</div>
);

export default function Author() {
	const {selectedAuthor, setSelectedAuthor} = useAuthorContext();
	const router = useRouter();
	
	if (!selectedAuthor) {
		return (
			<div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center bg-slate-50 dark:bg-slate-900/50 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
				<div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full mb-4">
					<AuthorIcon className="w-12 h-12 text-slate-400 opacity-50" />
				</div>
				<h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No Author Selected</h3>
				<p className="text-slate-500 dark:text-slate-400 max-w-xs mx-auto mb-6">
					Please select an author from the list to view their details.
				</p>
				<button
					onClick={() => {
						setSelectedAuthor(selectedAuthor);
						router.push(`/authors`);
					}}
					className="flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors font-medium"
				>
					<ArrowLeft className="w-4 h-4 mr-2" />
					Back to List
				</button>
			</div>
		);
	}
	
	return (
		<div className="max-w-6xl mx-auto p-4 md:p-6 lg:p-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
			<div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
				<div className="flex items-center gap-6">
					<div className="relative">
						<div className="w-28 h-28 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-[2rem] flex items-center justify-center text-white shadow-2xl shadow-indigo-200 dark:shadow-none border-4 border-white dark:border-slate-800">
              			<span className="text-4xl font-black tracking-tighter italic">
              			  {selectedAuthor.firstName[0]}{selectedAuthor.lastName[0]}
              			</span>
						</div>
						
						<div className="absolute -top-2 -right-2 bg-white dark:bg-slate-900 p-2 rounded-full shadow-lg border border-slate-100 dark:border-slate-800">
							<BadgeCheck className="w-6 h-6 text-blue-500" fill="currentColor" fillOpacity={0.2} />
						</div>
					</div>
					
					<div>
						<div className="flex items-center gap-3 mb-2">
							<h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">
								{selectedAuthor.firstName} {selectedAuthor.lastName}
							</h1>
						</div>
						<div className="flex flex-wrap items-center gap-4 text-slate-500 dark:text-slate-400">
						  <span className="flex items-center px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-sm font-semibold">
							 <MapPin className="w-4 h-4 mr-2 text-rose-500" />
							  {selectedAuthor.nationality}
						  </span>
							
							<span className="text-xs font-mono bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 px-2 py-1 rounded">
							 ID: #{selectedAuthor.id}
						  </span>
						</div>
					</div>
				</div>
				
				<div className="flex items-center gap-2">
					<Link
						href="/authors"
						className="px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 bg-white dark:bg-gray-800 border border-slate-200 dark:border-gray-700 rounded-lg hover:bg-slate-50 dark:hover:bg-gray-700 transition-colors shadow-sm"
					>
						All Authors
					</Link>
					<button className="p-2.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
						<MoreVertical className="w-5 h-5"/>
					</button>
				</div>
			</div>
			
			<div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
				<div className="lg:col-span-7 space-y-8">
					<section className="relative p-8 bg-white dark:bg-slate-900/40 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 overflow-hidden group">
						<div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
							<Quote className="w-24 h-24 rotate-180" />
						</div>
						
						<h2 className="flex items-center text-2xl font-black text-slate-900 dark:text-white mb-6">
							<BookOpen className="w-6 h-6 mr-3 text-indigo-500" /> Biography
						</h2>
						
						<div
							className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-medium italic"
							dangerouslySetInnerHTML={{ __html: selectedAuthor.bio || "No biography" }}
						/>
					</section>
					
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<InfoBlock
							label="Date of Birth"
							value={selectedAuthor.dateOfBirth}
							icon={Calendar}
						/>
						<InfoBlock
							label="Date of Death"
							value={selectedAuthor.dateOfDeath || "Alive"}
							icon={History}
						/>
					</div>
				</div>
			</div>
		</div>
	);
}
