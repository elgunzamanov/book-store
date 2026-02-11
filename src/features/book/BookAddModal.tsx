"use client";

import {useModal} from "@/hooks/useModal";
import Button from "@/components/ui/button/Button";
import {Modal} from "@/components/ui/modal";
import React, {FC, useEffect, useState} from "react";
import {FaPlus} from "react-icons/fa";
import {AxiosError, HttpStatusCode} from "axios";
import Label from "@/components/form/Label";
import InputField from "@/components/form/input/InputField";
import Form from "@/components/form/Form";
import {addBook} from "@/services/book/bookService";
import RichTextEditor from "@/components/rich_text_editor";
import {StatusToast} from "@/components/common/StatusToast";
import DatePicker from "@/components/form/DatePicker";
import Select from "@/components/form/Select";
import {AuthorSummary} from "@/models/book/author";
import getLanguageCodes from "@/lib/data/languageCodes";
import getCurrencies from "@/lib/data/currencies";
import MultiSelect from "@/components/form/MultiSelect";
import {getAllAuthors} from "@/services/book/authorService";

interface BookAddModalProps {
	formFieldId: string;
	className?: string;
	onChange: () => void;
}

const BookAddModal: FC<BookAddModalProps> = ({formFieldId, className, onChange}) => {
	const {isOpen, openModal, closeModal} = useModal();
	
	const [title, setTitle] = useState<string>("");
	const [subtitle, setSubtitle] = useState<string | null>(null);
	const [description, setDescription] = useState<string>("");
	const [languageCode, setLanguageCode] = useState<string>("en");
	const [publicationDate, setPublicationDate] = useState<Date | undefined>(undefined);
	const [edition, setEdition] = useState<number>(1);
	const [isbn, setIsbn] = useState<string>("");
	const [price, setPrice] = useState<number>(0);
	const [currency, setCurrency] =  useState<string>("USD");
	const [stockQuantity, setStockQuantity] = useState<number>(0);
	const [pageCount, setPageCount] = useState<number>(1);
	const [coverImageUrl, setCoverImageUrl] = useState<string>("");
	const [allAuthors, setAllAuthors] = useState<AuthorSummary[]>([]);
	const [selectedAuthorIds, setSelectedAuthorIds] = useState<number[]>([]);
	
	const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
	const [, setStatus] = useState<{ message: string | null; code: HttpStatusCode | null; }>(
		{message: null, code: null}
	);
	
	useEffect(() => {
		getAllAuthors().then((data) => {
			setAllAuthors(data);
		});
	}, []);
	
	const handleCloseModal = () => {
		closeModal();
		setStatus({message: null, code: null});
	};
	
	function handleError(message: string, code: number = HttpStatusCode.InternalServerError) {
		setStatus({ message, code });
		StatusToast({
			title: 'Error',
			message,
			variant: 'error',
			isHtml: true
		});
	}
	
	const handleSubmit = async () => {
		if (isSubmitting) return;
		setIsSubmitting(true);
		
		const payload = {
			title,
			subtitle,
			description,
			languageCode,
			publicationDate,
			edition,
			isbn,
			price,
			currency,
			stockQuantity,
			pageCount,
			coverImageUrl,
			authorIds: selectedAuthorIds
		};
		
		try {
			const response = await addBook(payload);
			const message = response?.message;
			const code = response?.status;
			setStatus({message, code});
			
			if (code === HttpStatusCode.Created) {
				setTitle("");
				setSubtitle("");
				setDescription("");
				setLanguageCode("");
				setPublicationDate(undefined);
				setEdition(1);
				setIsbn("");
				setPrice(0);
				setCurrency("");
				setStockQuantity(0);
				setPageCount(0);
				setCoverImageUrl("");
				setSelectedAuthorIds([]);
				onChange?.();
				
				StatusToast({
					title: 'Success',
					message: message,
					variant: 'success',
					isHtml: true
				});
			}
		} catch (error) {
			if (error instanceof AxiosError) {
				handleError(error.response?.data?.message ?? "Request failed",
					error.response?.data?.status ?? HttpStatusCode.InternalServerError);
			} else {
				handleError("An unexpected error occurred");
			}
		} finally {
			setIsSubmitting(false);
		}
	};
	
	return (
		<>
			<Button size="sm" type="button" variant="primary" className="mb-3" onClick={openModal}>
				<FaPlus/>
			</Button>
			
			<Modal
				isOpen={isOpen}
				onClose={handleCloseModal}
				className="w-full h-full p-5 lg:p-10 overflow-y-auto grid place-items-center"
			>
				<Form className="min-w-xs sm:min-w-sm md:min-w-md lg:min-w-2xl" onSubmit={handleSubmit}>
					<h4 className="mb-6 text-2xl font-medium text-gray-800 dark:text-white/90">
						Add Book
					</h4>
					
					<div className="sm:max-w-2xl grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 mb-3">
						<div className="col-span-1 sm:col-span-2">
							<Label htmlFor={`${formFieldId}_title`}>Title</Label>
							<InputField
								type="text"
								name={`${formFieldId}_title`}
								id={`${formFieldId}_title`}
								value={title}
								onChange={e => {
									setTitle(e.target.value);
								}}
								required
								className={className}
							/>
						</div>
					</div>
					
					<div className="sm:max-w-2xl grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 mb-3">
						<div className="col-span-1 sm:col-span-2">
							<Label htmlFor={`${formFieldId}_subtitle`}>Subtitle</Label>
							<InputField
								type="text"
								name={`${formFieldId}_subtitle`}
								id={`${formFieldId}_subtitle`}
								value={subtitle ?? ""}
								onChange={e => {
									setSubtitle(e.target.value);
								}}
								required
								className={className}
							/>
						</div>
					</div>
					
					<div className="max-w-2xl mb-5">
						<Label htmlFor="text">Description</Label>
						<RichTextEditor content={description} onChange={setDescription}/>
					</div>
					
					<div className="max-w-[10rem] mb-5">
						<Label htmlFor={`${formFieldId}_language_code`}>Language Code</Label>
						<Select
							options={getLanguageCodes()}
							value={languageCode}
							onChange={(option) => {
								setLanguageCode(option.value);
							}}
							required
						/>
					</div>
					
					<div className="max-w-sm mb-5">
						<Label htmlFor={`${formFieldId}_date`}>Publication Date</Label>
						<DatePicker
							mode="single"
							id={`${formFieldId}_date`}
							className="mb-5"
							value={publicationDate ? [publicationDate] : []}
							onChange={(dates) => setPublicationDate(dates[0])}
							required
						/>
					</div>
					
					<div className="sm:max-w-[10rem] grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 mb-3">
						<div className="col-span-1 sm:col-span-2">
							<Label htmlFor={`${formFieldId}_edition`}>Edition</Label>
							<InputField
								type="number"
								name={`${formFieldId}_edition`}
								id={`${formFieldId}_edition`}
								value={edition}
								min={1}
								onChange={e => {
									setEdition(Number(e.target.value));
								}}
								required
								className={className}
							/>
						</div>
					</div>
					
					<div className="sm:max-w-sm grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 mb-3">
						<div className="col-span-1 sm:col-span-2">
							<Label htmlFor={`${formFieldId}_isbn`}>ISBN</Label>
							<InputField
								type="text"
								name={`${formFieldId}_isbn`}
								id={`${formFieldId}_isbn`}
								value={isbn}
								placeholder="978-0-13-468599-1"
								onChange={e => {
									setIsbn(e.target.value);
								}}
								required
								className={className}
							/>
						</div>
					</div>
					
					<div className="sm:max-w-[10rem] grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 mb-3">
						<div className="col-span-1 sm:col-span-2">
							<Label htmlFor={`${formFieldId}_price`}>Price</Label>
							<InputField
								type="number"
								name={`${formFieldId}_price`}
								id={`${formFieldId}_price`}
								value={price}
								min={0}
								step={0.01}
								onChange={e => {
									setPrice(Number(e.target.value));
								}}
								required
								className={className}
							/>
						</div>
					</div>
					
					<div className="max-w-[15rem] mb-5">
						<Label htmlFor={`${formFieldId}_currency`}>Currency</Label>
						<Select
							options={getCurrencies()}
							value={currency}
							onChange={(option) => {
								setCurrency(option.value);
							}}
							required
						/>
					</div>
					
					<div className="sm:max-w-[10rem] grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 mb-3">
						<div className="col-span-1 sm:col-span-2">
							<Label htmlFor={`${formFieldId}_stock_quantity`}>Stock Quantity</Label>
							<InputField
								type="number"
								name={`${formFieldId}_stock_quantity`}
								id={`${formFieldId}_stock_quantity`}
								value={stockQuantity}
								min={0}
								onChange={e => {
									setStockQuantity(Number(e.target.value));
								}}
								required
								className={className}
							/>
						</div>
					</div>
					
					<div className="sm:max-w-[10rem] grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 mb-3">
						<div className="col-span-1 sm:col-span-2">
							<Label htmlFor={`${formFieldId}_page_count`}>Page Count</Label>
							<InputField
								type="number"
								name={`${formFieldId}_page_count`}
								id={`${formFieldId}_page_count`}
								value={pageCount}
								min={1}
								onChange={e => {
									setPageCount(Number(e.target.value));
								}}
								required
								className={className}
							/>
						</div>
					</div>
					
					<div className="sm:max-w-2xl grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 mb-3">
						<div className="col-span-1 sm:col-span-2">
							<Label htmlFor={`${formFieldId}_cover_image_url`}>Cover Image URL</Label>
							<InputField
								type="text"
								name={`${formFieldId}_cover_image_url`}
								id={`${formFieldId}_cover_image_url`}
								value={coverImageUrl}
								onChange={e => {
									setCoverImageUrl(e.target.value);
								}}
								required
								className={className}
							/>
						</div>
					</div>
					
					<MultiSelect
						label="Authors"
						options={allAuthors.map(author => ({
							value: author.id.toString(),
							text: author.firstName + ' ' + author.lastName
						}))}
						value={selectedAuthorIds.map(id => id.toString())}
						onChange={(selectedValues: string[]) => {
							const ids = selectedValues.map(v => Number(v));
							setSelectedAuthorIds(ids);
						}}
						required
					/>
					
					<div className="flex items-center justify-start w-full gap-3 mt-8">
						<Button type="button" variant="secondary" onClick={handleCloseModal}>
							Close
						</Button>
						
						<Button type="submit" variant="primary">
							{isSubmitting ? "Adding..." : "Add"}
						</Button>
					</div>
				</Form>
			</Modal>
		</>
	);
};

export default BookAddModal;
