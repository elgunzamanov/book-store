"use client";

import {useModal} from "@/hooks/useModal";
import Button from "@/components/ui/button/Button";
import {Modal} from "@/components/ui/modal";
import React, {FC, useState} from "react";
import {AxiosError, HttpStatusCode} from "axios";
import Label from "@/components/form/Label";
import InputField from "@/components/form/input/InputField";
import Form from "@/components/form/Form";
import {updateAuthor} from "@/services/book/authorService";
import {FiEdit} from "react-icons/fi";
import {StatusToast} from "@/components/common/StatusToast";
import {Author} from "@/models/book/author";
import RichTextEditor from "@/components/rich_text_editor";
import DatePicker from "@/components/form/DatePicker";
import Select from "@/components/form/Select";
import getCountries from "@/lib/data/countries";

interface AuthorUpdateModalProps {
	formFieldId: string;
	className?: string;
	author: Author;
	onChange: () => void;
}

const AuthorUpdateModal: FC<AuthorUpdateModalProps> = (
	{
		formFieldId,
		className,
		author,
		onChange,
	}
) => {
	const {isOpen, openModal, closeModal} = useModal();
	
	const [firstName, setFirstName] = useState<string>(author?.firstName ?? "");
	const [lastName, setLastName] = useState<string>(author?.lastName ?? "");
	const [bio, setBio] = useState<string>(author?.bio ?? "");
	const [selectedDates, setSelectedDates] = useState<(Date | null)[]>([
		author?.dateOfBirth ? new Date(author.dateOfBirth) : null,
		author?.dateOfDeath ? new Date(author.dateOfDeath) : null
	]);
	const [nationality, setNationality] = useState<string>(author?.nationality ?? "");
	
	const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
	const [, setStatus] = useState<{ message: string | null; code: HttpStatusCode | null }>(
		{message: null, code: null}
	);
	
	const handleCloseModal = () => {
		closeModal();
		setStatus({message: null, code: null});
	};
	
	function handleError(message: string, code: number = HttpStatusCode.InternalServerError) {
		setStatus({message, code});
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
		
		const [dateOfBirth, dateOfDeath] = [
			selectedDates[0]?.toLocaleDateString("en-CA"),
			selectedDates[1]?.toLocaleDateString("en-CA")
		];
		
		const payload = {
			firstName,
			lastName,
			bio,
			dateOfBirth,
			dateOfDeath,
			nationality
		};
		
		try {
			const response = await updateAuthor(author?.id, payload);
			const message = response?.message;
			const code = response?.status;
			setStatus({message, code});
			
			if (response?.status === HttpStatusCode.Ok) {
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
			<Button type="button" variant="success" onClick={openModal} className="mb-3">
				<FiEdit/>
			</Button>
			
			<Modal
				isOpen={isOpen}
				onClose={handleCloseModal}
				className="w-full h-full p-5 lg:p-10 overflow-y-auto grid place-items-center"
			>
				<Form className="min-w-xs sm:min-w-sm md:min-w-md lg:min-w-2xl" onSubmit={handleSubmit}>
					<h4 className="mb-6 text-2xl font-medium text-gray-800 dark:text-white/90">
						Update Author
					</h4>
					
					<div className="sm:max-w-2xl grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 mb-3">
						<div className="col-span-1 sm:col-span-2">
							<Label htmlFor={`${formFieldId}_firstName`}>First Name</Label>
							<InputField
								type="text"
								name={`${formFieldId}_firstName`}
								id={`${formFieldId}_firstName`}
								value={firstName}
								onChange={e => {
									setFirstName(e.target.value);
								}}
								required
								className={className}
							/>
						</div>
					</div>
					
					<div className="sm:max-w-2xl grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 mb-3">
						<div className="col-span-1 sm:col-span-2">
							<Label htmlFor={`${formFieldId}_lastName`}>Last Name</Label>
							<InputField
								type="text"
								name={`${formFieldId}_lastName`}
								id={`${formFieldId}_lastName`}
								value={lastName}
								onChange={e => {
									setLastName(e.target.value);
								}}
								required
								className={className}
							/>
						</div>
					</div>
					
					<div className="max-w-2xl mb-5">
						<Label htmlFor="text">Bio</Label>
						<RichTextEditor content={bio} onChange={setBio}/>
					</div>
					
					<div className="max-w-sm mb-5">
						<Label htmlFor={`${formFieldId}_date`}>Birth and Death Date</Label>
						<DatePicker
							mode="range"
							id={`${formFieldId}_date`}
							className="mb-5"
							value={selectedDates.filter((d): d is Date => d !== null)}
							onChange={(dates) => {
								setSelectedDates([
									dates[0] || null,
									dates[1] || null
								]);
							}}
							required
						/>
					</div>
					
					<div className="max-w-sm mb-5">
						<Label htmlFor={`${formFieldId}_nationality`}>Nationality</Label>
						<Select
							options={getCountries()}
							value={nationality}
							onChange={(option) => setNationality(option.value)}
							required
						/>
					</div>
					
					<div className="flex items-center justify-start w-full gap-3 mt-8">
						<Button type="button" variant="secondary" onClick={handleCloseModal}>
							Close
						</Button>
						
						<Button type="submit" variant="success">
							{isSubmitting ? "Updating..." : "Update"}
						</Button>
					</div>
				</Form>
			</Modal>
		</>
	);
};

export default AuthorUpdateModal;
