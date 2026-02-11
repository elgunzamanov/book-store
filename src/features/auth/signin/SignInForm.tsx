"use client";

import Checkbox from "@/components/form/input/Checkbox";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import Button from "@/components/ui/button/Button";
import {FaEye, FaEyeSlash} from "react-icons/fa";
import React, {useState} from "react";
import {AxiosError, HttpStatusCode} from 'axios';
import {useRouter} from 'next/navigation';
import {signinUser} from "@/services/auth/signInService";
import {StatusToast} from "@/components/common/StatusToast";
import Link from "next/link";

const SignInForm = () => {
	const router = useRouter();
	
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [keepMeSignedIn, setKeepMeSignedIn] = useState(false);
	
	const [showPassword, setShowPassword] = useState(false);
	const [isSubmitting, setIsSubmitting] = useState(false);
	// TODO: const [retryAfterSec, setRetryAfterSec] = React.useState(0);
	const [, setStatus] = useState<{ message: string | null; code: HttpStatusCode | null; }>(
		{message: null, code: null}
	);
	
	function handleError(message: string, code: number = HttpStatusCode.InternalServerError) {
		setStatus({ message, code });
		StatusToast({
			title: 'Error',
			message,
			variant: 'error',
			isHtml: true
		});
	}
	
	const handleSignin = async (e: React.FormEvent) => {
		e.preventDefault();
		// TODO: if (retryAfterSec > 0) return;
		
		if (isSubmitting) return;
		setIsSubmitting(true);
		
		const payload = {
			email,
			password,
			keepMeSignedIn
		};
		
		try {
			const response = await signinUser(payload);
			const message = response?.message;
			const code = response?.status;
			setStatus({message, code});
			
			if (code === HttpStatusCode.Ok) {
				// TODO: setRetryAfterSec(0);
				const expiresAt = response?.data?.expiresAt;
				sessionStorage.setItem("expiresAt", String(expiresAt));
				router.push('/signin/2fa');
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
		<div className="flex flex-col flex-1 lg:w-1/2 w-full">
			<div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
				<div>
					<div className="mb-5 sm:mb-8">
						<h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
							Sign In
						</h1>
						<p className="text-sm text-gray-500 dark:text-gray-400">
							Enter your email and password to sign in!
						</p>
					</div>
					
					<div>
						<form onSubmit={handleSignin} method="POST">
							<div className="space-y-6">
								<div>
									<Label>
										Email <span className="text-error-500">*</span>{" "}
									</Label>
									<Input
										type="email"
										placeholder="info@gmail.com"
										value={email}
										onChange={(e) => setEmail(e.target.value)}
										required
										autoComplete="email"
									/>
								</div>
								
								<div>
									<Label>
										Password <span className="text-error-500">*</span>{" "}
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
								
								<div className="flex items-center justify-between">
									<div className="flex items-center gap-3">
										<Checkbox checked={keepMeSignedIn} onChange={setKeepMeSignedIn}/>
										<span className="block font-normal text-gray-700 text-theme-sm dark:text-gray-400">
                                 Keep me signed in
                              </span>
									</div>
								</div>
								
								<div>
									<Button
										className="w-full"
										type="submit"
										variant="primary"
										size="auth"
										disabled={/* TODO: retryAfterSec > 0 || */isSubmitting}
									>
										{isSubmitting ? "Signing in..." : "Sign in"}
									</Button>
								</div>
							</div>
						</form>
						
						<div className="mt-5">
							<p className="text-sm font-normal text-center text-gray-700 dark:text-gray-400 sm:text-start">
								Don&apos;t have an account? {""}
								<Link
									href="/signup"
									className="text-brand-500 hover:text-brand-600 dark:text-brand-400"
								>
									Sign Up
								</Link>
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default SignInForm;
