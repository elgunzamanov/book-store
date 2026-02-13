"use client";

import {BookOpen} from "lucide-react";
import React, {useEffect, useState} from "react";
import {getBooks} from "@/services/book/bookService";
import {BookResponse} from "@/models/book/book";

export default function RecentBooks() {
	const [books, setBooks] = useState<BookResponse>();
	const [loading, setLoading] = useState<boolean>(true);
	const [error, setError] = useState<string | null>(null);
	
	useEffect(() => {
		async function fetchBooks() {
			try {
				setLoading(true);
				const data = await getBooks(1, 3);
				setBooks(data);
			} catch (err) {
				setError("Failed to fetch books");
				console.error(err);
			} finally {
				setLoading(false);
			}
		}
		
		fetchBooks().then();
	}, []);
	
	if (loading) return <p className="text-gray-400">Loading...</p>;
	if (error) return <p className="text-error-400">{error}</p>;
	
	return (
		<div className="divide-y divide-white/5">
			{books?.content.map((book, i) => (
				<div
					key={i}
					className="p-5 hover:bg-white/5 transition-colors flex items-center justify-between group cursor-pointer"
				>
					<div className="flex items-center gap-5">
						<div
							className="w-30 h-30 bg-white/5 border border-white/10 rounded-lg flex-shrink-0 flex items-center justify-center text-gray-500 group-hover:text-brand-400 transition-colors shadow-theme-xs">
							{book.coverImageUrl ? (
								<img
									src={book.coverImageUrl}
									alt={book.title}
									className="w-full h-full object-cover rounded-xl"
								/>
							) : (
								<div className="w-full h-full flex items-center justify-center bg-brand-25 dark:bg-brand-950/20">
									<BookOpen size={100} className="text-brand-300" />
								</div>
							)}
						</div>
						
						<div>
							<h4
								className="text-theme-sm font-bold text-white leading-tight group-hover:text-brand-400 transition-colors">
								{book.title}
							</h4>
							<p className="text-theme-xs text-gray-500 mt-1">
								{book.subtitle}
							</p>
						</div>
					</div>
					
					<div className="text-right">
						<div className="text-theme-sm font-bold text-white">
							{book.price} {book.currency}
						</div>
					</div>
				</div>
			))}
		</div>
	);
}
