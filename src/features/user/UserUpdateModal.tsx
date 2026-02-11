"use client";

import {useModal} from "@/hooks/useModal";
import Button from "@/components/ui/button/Button";
import {Modal} from "@/components/ui/modal";
import React, {FC, useEffect, useState} from "react";
import {AxiosError, HttpStatusCode} from "axios";
import Label from "@/components/form/Label";
import InputField from "@/components/form/input/InputField";
import Form from "@/components/form/Form";
import {updateUser} from "@/services/user/userService";
import {FiEdit} from "react-icons/fi";
import {StatusToast} from "@/components/common/StatusToast";
import { User } from "@/models/user/user";
import { Role } from "@/models/user/role";
import Checkbox from "@/components/form/input/Checkbox";
import {getAllRoles} from "@/services/user/roleService";
import MultiSelect from "@/components/form/MultiSelect";

interface UserUpdateModalProps {
	formFieldId: string;
	className?: string;
	user: User;
	onChange: () => void;
}

const UserUpdateModal: FC<UserUpdateModalProps> = (
	{
		formFieldId,
		className,
		user,
		onChange,
	}
) => {
	const {isOpen, openModal, closeModal} = useModal();
	
	const [firstName, setFirstName] = useState<string>(user?.firstName ?? "");
	const [lastName, setLastName] = useState<string>(user?.lastName ?? "");
	const [email, setEmail] = useState<string>(user?.email ?? "");
	const [isEnabled, setIsEnabled] = useState<boolean>(user?.isEnabled ?? true);
	const [allRoles, setAllRoles] = useState<Role[]>([]);
	const [roles, setRoles] = useState<Role[]>(user?.roles ?? []);
	
	const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
	const [, setStatus] = useState<{ message: string | null; code: HttpStatusCode | null }>(
		{message: null, code: null}
	);
	
	useEffect(() => {
		getAllRoles().then((data) => {
			setAllRoles(data);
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
			firstName,
			lastName,
			email,
			isEnabled,
			roles
		};
		
		try {
			const response = await updateUser(user?.id, payload);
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
						Update User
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
					
					<div className="sm:max-w-2xl grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 mb-3">
						<div className="col-span-1 sm:col-span-2">
							<Label htmlFor={`${formFieldId}_email`}>Email</Label>
							<InputField
								type="email"
								name={`${formFieldId}_email`}
								id={`${formFieldId}_email`}
								value={email}
								onChange={e => {
									setEmail(e.target.value);
								}}
								required
								className={className}
							/>
						</div>
					</div>
					
					<div className="sm:max-w-2xl mb-4">
						<Checkbox
							id={`${formFieldId}_is_enabled`}
							label="Enabled"
							checked={isEnabled}
							onChange={(checked) => setIsEnabled(checked)}
						/>
					</div>
					
					<div className="sm:max-w-2xl mb-5">
						<MultiSelect
							label="Roles"
							options={allRoles.map(role => ({
								value: role.name,
								text: role.name
							}))}
							value={roles.map(r => r.name)}
							onChange={(selectedValues: string[]) => {
								const selectedRoles = allRoles.filter(role => selectedValues.includes(role.name));
								setRoles(selectedRoles);
							}}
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

export default UserUpdateModal;
