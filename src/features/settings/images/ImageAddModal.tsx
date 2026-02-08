"use client";

import React, {FC, useRef, useState} from "react";
import Button from "@/components/ui/button/Button";
import {Modal} from "@/components/ui/modal";
import Label from "@/components/form/Label";
import {useModal} from "@/hooks/useModal";
import {AxiosError, HttpStatusCode} from "axios";
import Form from "@/components/form/Form";
import InputField from "@/components/form/input/InputField";
import {FaPlus} from "react-icons/fa";
import {createImage} from "@/services/common/imageService";
import FileInput from "@/components/form/input/FileInput";
import {StatusToast} from "@/components/common/StatusToast";

interface ImageAddFormProps {
	formFieldId: string;
	className?: string;
	onChange?: () => void;
	required: boolean[];
}

const ImageAddModal: FC<ImageAddFormProps> = (
	{formFieldId, className, onChange, required}: ImageAddFormProps
) => {
	const {isOpen, openModal, closeModal} = useModal();
	
	const [alt, setAlt] = useState("");
	const [width, setWidth] = useState(0);
	const [height, setHeight] = useState(0);
	const fileInputRef = useRef<HTMLInputElement>(null);
	const [file, setFile] = useState<File | null>(null);
	
	const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
	const [, setStatus] = useState<{ message: string | null; code: HttpStatusCode | null; }>(
		{message: null, code: null}
	);
	
	const handleCloseModal = () => {
		closeModal();
		setStatus({message: null, code: null});
	};
	
	const handleFileClear = () => {
		setFile(null);
		if (fileInputRef.current) {
			fileInputRef.current.value = "";
		}
	};
	
	const handleSubmit = async () => {
		if (isSubmitting) return;
		setIsSubmitting(true);
		
		const payload = new FormData();
		payload.append("alt", alt ?? '');
		payload.append("width", `${width}`);
		payload.append("height", `${height}`);
		if (file) {
			payload.append("file", file);
		}
		
		try {
			const response = await createImage(payload);
			const message = response?.message;
			const code = response?.status;
			setStatus({message, code});
			
			if (code === HttpStatusCode.Created) {
				setAlt("");
				setWidth(0);
				setHeight(0);
				handleFileClear();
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
				setStatus({
					message: error.response?.data?.message ?? "Request failed.",
					code: error.response?.data?.status ?? HttpStatusCode.InternalServerError
				});
				
				StatusToast({
					title: 'Error',
					message: error.response?.data?.message ?? "Request failed.",
					variant: 'error',
					isHtml: true
				});
			} else {
				setStatus({
					message: "An unexpected error occurred.",
					code: HttpStatusCode.InternalServerError
				});
				
				StatusToast({
					title: 'Error',
					message: "An unexpected error occurred.",
					variant: 'error',
					isHtml: true
				});
			}
		} finally {
			setIsSubmitting(false);
		}
	};
	
	return (
		<>
			<Button type="button" variant="primary" onClick={openModal} className="mb-3">
				<FaPlus/>
			</Button>
			
			<Modal
				isOpen={isOpen}
				onClose={handleCloseModal}
				className="max-w-[584px] p-5 lg:p-10"
			>
				<Form className="max-w-md sm:max-w-xl" onSubmit={handleSubmit}>
					<h4 className="mb-6 text-lg font-medium text-gray-800 dark:text-white/90">
						Add Image
					</h4>
					
					<div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
						<div className="col-span-1 sm:col-span-2">
							<Label htmlFor={`${formFieldId}_alternative_text`}>Alternative Text</Label>
							<InputField
								type="text"
								name={`${formFieldId}_alternative_text`}
								id={`${formFieldId}_alternative_text`}
								value={alt}
								onChange={e => setAlt(e.target.value)}
								required={required?.[0]}
								className={`mb-5 text-base md:text-[1rem] ${className ?? ''}`}
							/>
						</div>
					</div>
					
					<div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
						<div className="col-span-1">
							<Label htmlFor={`${formFieldId}_width`}>Width</Label>
							<InputField
								type="number"
								name={`${formFieldId}_width`}
								id={`${formFieldId}_width`}
								min={0}
								value={Number(width) || ''}
								onChange={e => setWidth(Math.abs(Number(e.target.value)))}
								required={required?.[1]}
								className={`mb-5 text-base md:text-[1rem] ${className ?? ''}`}
							/>
						</div>
						
						<div className="col-span-1">
							<Label htmlFor={`${formFieldId}_height`}>Height</Label>
							<InputField
								type="number"
								name={`${formFieldId}_height`}
								id={`${formFieldId}_height`}
								min={0}
								value={Number(height) || ''}
								onChange={e => setHeight(Math.abs(Number(e.target.value)))}
								required={required?.[2]}
								className={`mb-5 text-base md:text-[1rem] ${className ?? ''}`}
							/>
						</div>
					</div>
					
					<div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
						<div className="col-span-1 sm:col-span-2">
							<Label htmlFor={formFieldId}>Upload file</Label>
							<FileInput
								aria-describedby={`${formFieldId}_help`}
								id={formFieldId}
								className={`mb-5 text-base md:text-[1rem] ${className ?? ''}`}
								ref={fileInputRef}
								onChange={e => {
									if (e.target.files && e.target.files.length > 0) {
										setFile(e.target.files[0]);
									}
								}}
							/>
						</div>
					</div>
					
					<div className="flex items-center justify-end w-full gap-3 mt-6">
						<Button size="sm" type="button" variant="secondary" onClick={handleCloseModal}>
							Close
						</Button>
						
						<Button size="sm" type="submit" variant="primary">
							{isSubmitting ? "Adding..." : "Add"}
						</Button>
					</div>
				</Form>
			</Modal>
		</>
	);
};

export default ImageAddModal;
