import React from 'react';
import {
	Book as BookIcon,
	BadgeCheck,
	Calendar,
	MoreVertical,
	ArrowLeft,
	BookOpen,
	Globe,
	Layers,
	CreditCard,
	Package,
	FileText,
	LucideIcon
} from 'lucide-react';
import {useRouter} from "next/navigation";
import {useBookContext} from "@/context/BookContext";
import Image from "next/image";
import {formatPrice} from "@/lib/utils/currency";
import Link from "next/link";

interface InfoBlockProps {
	label: string;
	value: string | number | null;
	icon: LucideIcon;
}

const InfoBlock: React.FC<InfoBlockProps> = ({label, value, icon: Icon}) => (
	<div
		className="flex items-center gap-4 p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-md transition-all">
		<div
			className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center shrink-0">
			<Icon className="w-5 h-5 text-indigo-600 dark:text-indigo-400"/>
		</div>
		<div className="flex flex-col">
			<span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</span>
			<span className="text-sm font-bold text-slate-700 dark:text-slate-200">
        {value !== null && value !== undefined ? value : "N/A"}
      </span>
		</div>
	</div>
);

export default function Book() {
	const {selectedBook, setSelectedBook} = useBookContext();
	const router = useRouter();
	
	if (!selectedBook) {
		return (
			<div
				className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center bg-slate-50 dark:bg-slate-900/50 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
				<div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full mb-4">
					<BookIcon className="w-12 h-12 text-slate-400 opacity-50"/>
				</div>
				<h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No Book Selected</h3>
				<p className="text-slate-500 dark:text-slate-400 max-w-xs mx-auto mb-6">
					Please select a book from the catalog to view detailed information.
				</p>
				<button
					onClick={() => {
						setSelectedBook(selectedBook);
						router.push(`/books`);
					}}
					className="flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors font-medium">
					<ArrowLeft className="w-4 h-4 mr-2"/>
					Back to List
				</button>
			</div>
		);
	}
	
	return (
		<div
			className="max-w-6xl mx-auto p-4 md:p-6 lg:p-8 animate-in fade-in slide-in-from-bottom-4 duration-700 font-sans">
			<div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-10">
				<div className="flex flex-col md:flex-row items-center md:items-start gap-6">
					<div className="relative group">
						{selectedBook.coverImageUrl ? (
							<div className="relative w-32 h-44">
								<Image
									src={selectedBook.coverImageUrl}
									alt={selectedBook.title}
									className="w-32 h-44 object-cover rounded-2xl shadow-2xl border-4 border-white dark:border-slate-800"
									fill
									unoptimized
								/>
							</div>
						) : (
							<div
								className="w-32 h-44 bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 rounded-2xl flex flex-col items-center justify-center text-white shadow-2xl border-4 border-white dark:border-slate-800 p-4 text-center">
								<BookIcon className="w-10 h-10 mb-2 opacity-50"/>
								<span className="text-[10px] font-black uppercase tracking-tighter leading-tight">
                        {selectedBook.title}
                    </span>
							</div>
						)}
						
						<div
							className="absolute -top-2 -right-2 bg-white dark:bg-slate-900 p-2 rounded-full shadow-lg border border-slate-100 dark:border-slate-800">
							<BadgeCheck className="w-6 h-6 text-indigo-500" fill="currentColor" fillOpacity={0.2}/>
						</div>
					</div>
					
					<div className="text-center md:text-left">
						<div className="flex flex-col mb-2">
							<h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">
								{selectedBook.title}
							</h1>
							{selectedBook.subtitle && (
								<p className="text-lg font-medium text-slate-500 dark:text-slate-400 mt-1">
									{selectedBook.subtitle}
								</p>
							)}
						</div>
						
						<div
							className="flex flex-wrap justify-center md:justify-start items-center gap-4 text-slate-500 dark:text-slate-400">
							  	<span
									className="flex items-center px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-sm font-semibold">
								 	<Globe className="w-4 h-4 mr-2 text-indigo-500"/>
									{selectedBook.languageCode}
							  	</span>
							
							<span
								className="text-xs font-mono bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 px-2 py-1 rounded">
								 	ISBN: {selectedBook.isbn}
							  </span>
							
							<span
								className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 dark:text-emerald-400 px-2 py-1 rounded">
								 	ID: #{selectedBook.id}
							  </span>
						</div>
					</div>
				</div>
				
				<div className="flex items-center gap-2 self-center md:self-start">
					<Link
						href="/books"
						className="px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 bg-white dark:bg-gray-800 border border-slate-200 dark:border-gray-700 rounded-lg hover:bg-slate-50 dark:hover:bg-gray-700 transition-colors shadow-sm"
					>
						All Books
					</Link>
					
					<button
						className="p-2.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
						<MoreVertical className="w-5 h-5"/>
					</button>
				</div>
			</div>
			
			<div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
				<div className="lg:col-span-7 space-y-8">
					<section
						className="relative p-8 bg-white dark:bg-slate-900/40 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 overflow-hidden">
						<h2 className="flex items-center text-2xl font-black text-slate-900 dark:text-white mb-6">
							<BookOpen className="w-6 h-6 mr-3 text-indigo-500"/> Description
						</h2>
						
						<div className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
							{selectedBook.description}
						</div>
					</section>
					
					<section className="space-y-4">
						<h3 className="text-sm font-black uppercase tracking-widest text-slate-400 ml-2">Authors</h3>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							{selectedBook.authors.map(author => (
								<div key={author.id}
									  className="flex items-center gap-4 p-4 bg-indigo-50/50 dark:bg-indigo-500/5 rounded-2xl border border-indigo-100/50 dark:border-indigo-500/10">
									<div
										className="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center text-indigo-600 font-bold shadow-sm">
										{author.firstName[0]}{author.lastName[0]}
									</div>
									<div>
										<p className="text-sm font-bold text-slate-900 dark:text-white">{author.firstName} {author.lastName}</p>
										<p className="text-xs text-slate-500 font-medium">{author.nationality}</p>
									</div>
								</div>
							))}
						</div>
					</section>
				</div>
				
				<div className="lg:col-span-5 space-y-4">
					<h3 className="text-sm font-black uppercase tracking-widest text-slate-400 ml-2">Specifications</h3>
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
						<InfoBlock
							label="Publication Date"
							value={selectedBook.publicationDate?.toString() || "N/A"}
							icon={Calendar}
						/>
						<InfoBlock
							label="Edition"
							value={`${selectedBook.edition}${selectedBook.edition === 1 ? 'st' : selectedBook.edition === 2 ? 'nd' : 'th'} Edition`}
							icon={Layers}
						/>
						<InfoBlock
							label="Price"
							value={`${formatPrice(selectedBook.price, selectedBook.currency)}`}
							icon={CreditCard}
						/>
						<InfoBlock
							label="Stock Status"
							value={selectedBook.stockQuantity > 0 ? `${selectedBook.stockQuantity} available` : "Out of stock"}
							icon={Package}
						/>
						<InfoBlock
							label="Page Count"
							value={`${selectedBook.pageCount} pages`}
							icon={FileText}
						/>
						<InfoBlock
							label="Publisher"
							value={selectedBook.publisher}
							icon={BadgeCheck}
						/>
					</div>
				</div>
			</div>
		</div>
	);
}
