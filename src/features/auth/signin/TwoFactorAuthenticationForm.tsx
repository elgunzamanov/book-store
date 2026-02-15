"use client";

import React, {useEffect, useState} from "react";
import {AxiosError, HttpStatusCode} from "axios";
import Button from "@/components/ui/button/Button";
import {useRouter} from "next/navigation";
import {verifyOtp} from "@/services/auth/signInService";
import {InputOTP, InputOTPGroup, InputOTPSlot} from "@/components/ui/input-otp";
import {handleError} from "@/lib/utils/handleError";

const TwoFactorAuthenticationForm = () => {
	const router = useRouter();
	const [otp, setOtp] = useState("");
	const [timeLeft, setTimeLeft] = useState<number | null>(null);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [, setStatus] = useState<{ message: string | null; code: HttpStatusCode | null }>({message: null, code: null});
	
	useEffect(() => {
		const expiry = sessionStorage.getItem("otpExpiry");
		
		if (!expiry) {
			router.replace("/signin");
			return;
		}
		
		const expiryTimestamp = Number(expiry);
		
		const checkAndSetTimer = () => {
			const now = Date.now();
			const distance = Math.ceil((expiryTimestamp - now) / 1000);
			
			if (distance <= 0) {
				sessionStorage.removeItem("otpExpiry");
				router.replace("/signin");
				return 0;
			}
			return distance;
		};
		
		const initial = checkAndSetTimer();
		setTimeLeft(initial);
		
		const interval = setInterval(() => {
			const current = checkAndSetTimer();
			setTimeLeft(current);
			if (current <= 0) clearInterval(interval);
		}, 1000);
		
		return () => clearInterval(interval);
	}, [router]);
	
	const handleVerify = async (e: React.FormEvent) => {
		e.preventDefault();
		if (isSubmitting || !timeLeft || timeLeft <= 0) return;
		setIsSubmitting(true);
		
		try {
			const response = await verifyOtp(otp);
			if (response?.status === HttpStatusCode.Ok) {
				sessionStorage.removeItem("otpExpiry");
				router.replace("/");
			}
		} catch (error) {
			if (error instanceof AxiosError) {
				handleError(setStatus, error.response?.data?.message ?? "Error", error.response?.status ?? 500);
			}
		} finally {
			setIsSubmitting(false);
		}
	};
	
	const isLoaded = timeLeft !== null;
	
	return (
		<div className="flex flex-col flex-1 lg:w-1/2 w-full">
			<div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
				<div className="text-center mb-5">
					<h1 className="mb-5 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
						Two-Factor Authentication
					</h1>
					<p className="text-md text-gray-500 dark:text-gray-400">
						Enter the 6-digit code sent to your email.
					</p>
				</div>
				
				<form onSubmit={handleVerify} className="space-y-6">
					<div className="flex flex-col items-center justify-center space-y-4">
						<InputOTP maxLength={6} onChange={(val) => setOtp(val)}>
							<InputOTPGroup>
								{[0, 1, 2, 3, 4, 5].map(i => <InputOTPSlot key={i} index={i}/>)}
							</InputOTPGroup>
						</InputOTP>
						
						<div className="h-6">
							{isLoaded && (
								<p className="text-md text-gray-500 dark:text-gray-400 text-center">
									{timeLeft > 0
										? `This code will expire in ${timeLeft} seconds.`
										: "The code has expired."}
								</p>
							)}
						</div>
					</div>
					
					<div className="flex justify-center">
						<Button
							type="submit"
							className="w-xs"
							variant="primary"
							size="auth"
							disabled={!isLoaded || isSubmitting || timeLeft <= 0}
						>
							{isSubmitting ? "Verifying..." : "Verify"}
						</Button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default TwoFactorAuthenticationForm;
