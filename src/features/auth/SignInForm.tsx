"use client";

import Checkbox from "@/components/form/input/Checkbox";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import Button from "@/components/ui/button/Button";
import {FaEye, FaEyeSlash} from "react-icons/fa";
import React, {useState} from "react";
import {AxiosError, HttpStatusCode} from 'axios';
import {useRouter} from 'next/navigation';
import {signinUser} from "@/services/security/authService";
import {StatusToast} from "@/components/common/StatusToast";

const SignInForm = () => {
	const router = useRouter();
	
	const [username, setUsername] = useState('');
	const [password, setPassword] = useState('');
	const [keepMeSignedIn, setKeepMeSignedIn] = useState(false);
	
	const [showPassword, setShowPassword] = useState(false);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [retryAfterSec, setRetryAfterSec] = React.useState(0);
	const [, setStatus] = useState<{ message: string | null; code: HttpStatusCode | null; }>(
		{message: null, code: null}
	);
	
	const handleSignin = async (e: React.FormEvent) => {
		e.preventDefault();
		if (retryAfterSec > 0) return;
		
		if (isSubmitting) return;
		setIsSubmitting(true);
		
		try {
			const response = await signinUser(username, password, keepMeSignedIn);
			const message = response?.message;
			const code = response?.status;
			setStatus({message, code});
			
			if (code === HttpStatusCode.Ok) {
				setRetryAfterSec(0);
				const expiresAt = response?.data?.expiresAt;
				sessionStorage.setItem("expiresAt", String(expiresAt));
				router.push('/signin/2fa');
			}
		} catch (error) {
			if (error instanceof AxiosError) {
				setStatus({
					message: error.response?.data?.message ?? "Request failed.",
					code: error.response?.data?.status ?? HttpStatusCode.InternalServerError
				});
				
				if (error.response?.status === HttpStatusCode.TooManyRequests) {
					setRetryAfterSec(
						error?.response.data?.retryAfterSec ||
						parseInt(error.response.headers["retry-after"] || "0", 10)
					);
				}
				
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
										value={username}
										onChange={(e) => setUsername(e.target.value)}
										required
										autoComplete="username"
									/>
								</div>
								
								<div>
									<Label>
										Password <span className="text-error-500">*</span>{" "}
									</Label>
									<div className="relative">
										<Input
											type={showPassword ? "text" : "password"}
											placeholder="••••••••"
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
										disabled={retryAfterSec > 0 || isSubmitting}
									>
										{isSubmitting ? "Signing in..." : "Sign in"}
									</Button>
								</div>
							</div>
						</form>
					</div>
				</div>
			</div>
		</div>
	);
};

export default SignInForm;
