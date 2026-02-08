"use client";

import React, {FC, useState} from "react";
import {Modal} from "@/components/ui/modal";
import {useModal} from "@/hooks/useModal";
import Image from "next/image";
import Button from "@/components/ui/button/Button";
import {FaTrash} from "react-icons/fa";
import {AxiosError, HttpStatusCode} from "axios";
import {Image as ImageModel} from "@/models/common";
import {deleteImage} from "@/services/common/imageService";
import {StatusToast} from "@/components/common/StatusToast";

interface ImageDeleteModalProps {
	image: ImageModel;
	onChange: () => void;
}

const ImageDeleteModal: FC<ImageDeleteModalProps> = ({image, onChange}) => {
	const {isOpen, openModal, closeModal} = useModal();
	
	const [, setStatus] = useState<{ message: string | null; code: HttpStatusCode | null }>(
		{message: null, code: null}
	);
	const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
	
	const handleCloseModal = () => {
		closeModal();
		setStatus({message: null, code: null});
	};
	
	const handleClick = async () => {
		if (isSubmitting) return;
		setIsSubmitting(true);
		
		try {
			const response = await deleteImage(image.id);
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
				setStatus({
					message: error.response?.data?.message ?? "Request failed.",
					code: error.response?.data?.status ?? HttpStatusCode.InternalServerError,
				});
				
				StatusToast({
					title: 'Error',
					message: error.response?.data?.message ?? "Request failed.",
					variant: 'error'
				});
			} else {
				setStatus({
					message: "An unexpected error occurred.",
					code: HttpStatusCode.InternalServerError,
				});
				
				StatusToast({
					title: 'Error',
					message: "An unexpected error occurred.",
					variant: 'error'
				});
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
					<div className="relative flex items-center justify-center z-1 mb-7">
						<Image
							src={image?.src ?? ""}
							width={160}
							height={90}
							alt={image?.alt ?? 'Image'}
						/>
					</div>
					
					<h4 className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white/90 sm:text-title-sm">
						Delete Image
					</h4>
					
					<p className="text-lg leading-6 text-gray-500 dark:text-gray-400">
						Are you sure want to delete this image?
					</p>
					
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
}

export default ImageDeleteModal;
