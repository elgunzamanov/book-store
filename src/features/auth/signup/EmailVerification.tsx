"use client";

import React, {useEffect, useState} from "react";
import {useSearchParams} from "next/navigation";
import Loader from "@/components/loader/Loader";
import {SuccessMessage} from "@/components/messages/signup/SuccessMessage";
import {ConflictMessage} from "@/components/messages/signup/ConflictMessage";
import {ErrorMessage} from "@/components/messages/signup/ErrorMessage";
import {verifyEmail} from "@/services/auth/signUpService";
import {AxiosError, HttpStatusCode} from "axios";

type Status = "loading" | "success" | "conflict" | "error";

const EmailVerification: React.FC = () => {
	const searchParams = useSearchParams();
	const token = searchParams.get("token");
	
	const [status, setStatus] = useState<Status>("loading");
	
	useEffect(() => {
		if (!token) return;
		
		const confirm = async (): Promise<void> => {
			try {
				setStatus("loading");
				await verifyEmail(token);
				setStatus("success");
			} catch (error: unknown) {
				if (
					error instanceof AxiosError &&
					error.response?.status === HttpStatusCode.Conflict
				) {
					setStatus("conflict");
				} else {
					setStatus("error");
				}
			}
		};
		
		void confirm();
	}, [token]);
	
	return (
		<div
			className="flex flex-col items-center justify-center min-h-[60vh] p-4 md:p-10 lg:p-20 w-[50vw] mx-auto">
			{status === "loading" && <Loader/>}
			{status === "success" && <SuccessMessage/>}
			{status === "conflict" && <ConflictMessage/>}
			{status === "error" && <ErrorMessage/>}
		</div>
	);
};

export default EmailVerification;
