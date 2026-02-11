import {FaTimesCircle} from "react-icons/fa";
import React from "react";

export const ErrorMessage = () => (
	<>
		<FaTimesCircle className="text-red-500 text-6xl mb-4"/>
		<h1 className="text-2xl text-red-500 font-bold mb-2">Email Verification Failed!</h1>
		<p className="text-gray-300 mb-4 max-w-lg text-center">
			Sorry, we could not verify your email 🙃<br/>
			Please go your inbox and try again later. If the problem persists, contact support.
		</p>
	</>
);
