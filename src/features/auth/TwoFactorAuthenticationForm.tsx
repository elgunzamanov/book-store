"use client";

import React, {useEffect, useState} from "react";
import {AxiosError, HttpStatusCode} from "axios";
import Button from "@/components/ui/button/Button";
import {useRouter} from "next/navigation";
import {verifyOtp} from "@/services/security/authService";
import {StatusToast} from "@/components/common/StatusToast";
import {InputOTP, InputOTPGroup, InputOTPSlot} from "@/components/ui/input-otp";

const TwoFactorAuthenticationForm = () => {
	const router = useRouter();
	
	const [otp, setOtp] = useState("");
	const [expiresAt, setExpiresAt] = useState<number | null>(null);
	const [timeLeft, setTimeLeft] = useState(0);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [retryAfterSec, setRetryAfterSec] = React.useState(0);
	
	const [, setStatus] = useState<{
		message: string | null;
		code: HttpStatusCode | null;
	}>({message: null, code: null});
	
	useEffect(() => {
		const storedExpiration = sessionStorage.getItem("expiresAt");
		if (storedExpiration) {
			const expiration = Number(storedExpiration);
			setExpiresAt(expiration);
			
			const remaining = Math.max(
				0,
				Math.floor((expiration - Date.now()) / 1000)
			);
			setTimeLeft(remaining);
		}
	}, []);
	
	useEffect(() => {
		if (!expiresAt) return;
		
		const interval = setInterval(() => {
			const remaining = Math.max(
				0,
				Math.floor((expiresAt - Date.now()) / 1000)
			);
			setTimeLeft(remaining);
			
			if (remaining <= 0) {
				clearInterval(interval);
			}
		}, 1000);
		
		return () => clearInterval(interval);
	}, [expiresAt]);
	
	const handleVerify = async (e: React.FormEvent) => {
		e.preventDefault();
		if (retryAfterSec > 0) return;
		if (isSubmitting) return;
		setIsSubmitting(true);
		
		try {
			const response = await verifyOtp(otp);
			const message = response?.data?.message;
			const code = response?.status;
			setStatus({message, code});
			
			if (response?.status === HttpStatusCode.Ok) {
				setRetryAfterSec(0);
				router.push("/");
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
					<div className="mb-5 sm:mb-5 text-center">
						<h1 className="mb-5 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
							Two-Factor Authentication
						</h1>
						
						<p className="text-md text-gray-500 dark:text-gray-400">
							Enter the 6-digit code sent to your email.
						</p>
					</div>
					
					<form onSubmit={handleVerify} className="space-y-6">
						<div className="flex flex-col items-center justify-center space-y-4">
							<div>
								<InputOTP maxLength={6} onChange={(val) => setOtp(val)}>
									<InputOTPGroup>
										<InputOTPSlot index={0}/>
										<InputOTPSlot index={1}/>
										<InputOTPSlot index={2}/>
										<InputOTPSlot index={3}/>
										<InputOTPSlot index={4}/>
										<InputOTPSlot index={5}/>
									</InputOTPGroup>
								</InputOTP>
							</div>
							
							<div className="text-center">
								<p className="text-md text-gray-500 dark:text-gray-400">
									{retryAfterSec > 0
										? `Please wait ${retryAfterSec} seconds before retrying.`
										: timeLeft > 0
											? `This code will expire in ${timeLeft} seconds.`
											: "The code has expired."
									}
								</p>
							</div>
						</div>
						
						<div className="flex justify-center">
							<Button
								type="submit"
								className="w-xs"
								variant="primary"
								size="auth"
								disabled={retryAfterSec > 0 || isSubmitting || timeLeft <= 0}
							>
								{isSubmitting ? "Verifying..." : "Verify"}
							</Button>
						</div>
					</form>
				</div>
			</div>
		</div>
	);
};

export default TwoFactorAuthenticationForm;
