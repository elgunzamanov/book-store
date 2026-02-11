"use client";

import React, {FC, useState} from "react";
import {Modal} from "@/components/ui/modal";
import {useModal} from "@/hooks/useModal";
import Button from "@/components/ui/button/Button";
import {FaTrash} from "react-icons/fa";
import {AxiosError, HttpStatusCode} from "axios";
import Badge from "@/components/ui/badge/Badge";
import {StatusToast} from "@/components/common/StatusToast";
import {Author} from "@/models/book/author";
import {deleteAuthor} from "@/services/book/authorService";

interface AuthorDeleteModalProps {
	author: Author;
	onChange: () => void;
}

const AuthorDeleteModal: FC<AuthorDeleteModalProps> = ({author, onChange}) => {
	const {isOpen, openModal, closeModal} = useModal();
	const [, setStatus] = useState<{ message: string | null; code: HttpStatusCode | null }>(
		{message: null, code: null}
	);
	const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
	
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
	
	const handleClick = async () => {
		if (isSubmitting) return;
		setIsSubmitting(true);
		
		try {
			const response = await deleteAuthor(author.id);
			const message = response?.message;
			const code = response?.status;
			setStatus({message, code});
			
			if (code === HttpStatusCode.Ok) {
				onChange?.();
				
				StatusToast({
					title: 'Success',
					message: message,
					variant: 'success'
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
			<Button type="button" variant="danger" onClick={openModal} className="mb-3">
				<FaTrash/>
			</Button>
			
			<Modal
				isOpen={isOpen}
				onClose={handleCloseModal}
				className="max-w-[600px] p-5 lg:p-10"
			>
				<div className="text-center">
					<h4 className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white/90 sm:text-title-sm">
						Delete Author
					</h4>
					
					<p className="text-lg leading-6 text-gray-500 dark:text-gray-400">
						Are you sure want to delete this author?
					</p>
					
					<Badge
						className="mt-3"
						variant="solid"
						color="error"
					>
						{author.firstName} {author.lastName}
					</Badge>
					
					<div className="flex items-center justify-end w-full gap-3 mt-6">
						<Button type="button" variant="secondary" onClick={handleCloseModal}>
							No
						</Button>
						
						<Button type="submit" variant="danger" onClick={handleClick}>
							Yes
						</Button>
					</div>
				</div>
			</Modal>
		</>
	);
};

export default AuthorDeleteModal;
