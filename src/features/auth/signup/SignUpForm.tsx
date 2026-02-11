"use client";

import Checkbox from "@/components/form/input/Checkbox";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import {FaEye, FaEyeSlash} from "react-icons/fa";
import Link from "next/link";
import React, {useState} from "react";
import Button from "@/components/ui/button/Button";
import {AxiosError, HttpStatusCode} from "axios";
import {StatusToast} from "@/components/common/StatusToast";
import {signUpUser} from "@/services/auth/signUpService";

export default function SignUpForm() {
	const [firstName, setFirstName] = useState('');
	const [lastName, setLastName] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [acceptTerms, setAcceptTerms] = useState(false);
	
	const [showPassword, setShowPassword] = useState(false);
	const [isSubmitting, setIsSubmitting] = useState(false);
	
	const [, setStatus] = useState<{ message: string | null; code: HttpStatusCode | null; }>(
		{message: null, code: null}
	);
	
	function handleError(message: string, code: number = HttpStatusCode.InternalServerError) {
		setStatus({message, code});
		StatusToast({
			title: 'Error',
			message,
			variant: 'error',
			isHtml: true
		});
	}
	
	const handleSignup = async (e: React.FormEvent) => {
		e.preventDefault();
		
		if (isSubmitting) return;
		setIsSubmitting(true);
		
		const payload = {
			firstName,
			lastName,
			email,
			password,
			acceptTerms
		};
		
		try {
			const response = await signUpUser(payload);
			const message = response?.message;
			const code = response?.status;
			setStatus({message, code});
			
			if (code === HttpStatusCode.Created) {
				const expiresAt = response?.data?.expiresAt;
				sessionStorage.setItem("expiresAt", String(expiresAt));
				
				StatusToast({
					title: "Success",
					message: message || "Signup successful! Please verify your email.",
					variant: "success",
					isHtml: true,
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
		<div className="flex flex-col flex-1 lg:w-1/2 w-full overflow-y-auto no-scrollbar">
			<div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
				<div>
					<div className="mb-5 sm:mb-8">
						<h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
							Sign Up
						</h1>
						
						<p className="text-sm text-gray-500 dark:text-gray-400">
							Enter your email and password to sign up!
						</p>
					</div>
					
					<div>
						<form onSubmit={handleSignup} method="POST">
							<div className="space-y-5">
								<div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
									<div className="sm:col-span-1">
										<Label>
											First Name<span className="text-error-500">*</span>
										</Label>
										<Input
											type="text"
											placeholder="Enter your first name"
											value={firstName}
											onChange={(e) => setFirstName(e.target.value)}
											required
											autoComplete="firstName"
										/>
									</div>
									
									<div className="sm:col-span-1">
										<Label>
											Last Name<span className="text-error-500">*</span>
										</Label>
										<Input
											type="text"
											placeholder="Enter your last name"
											value={lastName}
											onChange={(e) => setLastName(e.target.value)}
											required
											autoComplete="lastName"
										/>
									</div>
								</div>
								
								<div>
									<Label>
										Email<span className="text-error-500">*</span>
									</Label>
									<Input
										type="email"
										placeholder="Enter your email"
										value={email}
										onChange={(e) => setEmail(e.target.value)}
										required
										autoComplete="email"
									/>
								</div>
								
								<div>
									<Label>
										Password<span className="text-error-500">*</span>
									</Label>
									<div className="relative">
										<Input
											type={showPassword ? "text" : "password"}
											placeholder="Enter your password"
											value={password}
											onChange={(e) => setPassword(e.target.value)}
											required
											autoComplete="current-password"
										/>
										<span
											onClick={() => setShowPassword(!showPassword)}
											className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2"
										>
											 {showPassword ? (
												 <FaEye className="fill-gray-500 dark:fill-gray-400"/>
											 ) : (
												 <FaEyeSlash className="fill-gray-500 dark:fill-gray-400"/>
											 )}
									  	</span>
									</div>
								</div>
								
								<div className="flex items-center gap-3">
									<Checkbox
										className="w-5 h-5"
										checked={acceptTerms}
										onChange={setAcceptTerms}
									/>
									<p className="inline-block text-sm font-normal text-gray-500 dark:text-gray-400">
										By creating an account means you agree to the{" "}
										<span className="text-gray-800 dark:text-white/90">
										 	Terms and Conditions,
									  	</span>{" "}
										and our{" "}
										<span className="text-gray-800 dark:text-white">
										 	Privacy Policy
									  </span>
									</p>
								</div>
								
								<div>
									<Button
										className="w-full"
										type="submit"
										variant="primary"
										size="auth"
										disabled={isSubmitting}
									>
										{isSubmitting ? "Signing up..." : "Sign up"}
									</Button>
								</div>
							</div>
						</form>
						
						<div className="mt-5">
							<p className="text-sm font-normal text-center text-gray-700 dark:text-gray-400 sm:text-start">
								Already have an account? {""}
								<Link
									href="/signin"
									className="text-brand-500 hover:text-brand-600 dark:text-brand-400"
								>
									Sign In
								</Link>
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
