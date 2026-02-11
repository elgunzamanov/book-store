import {FaCheckCircle} from "react-icons/fa";
import React from "react";

export const SuccessMessage = () => (
	<>
		<FaCheckCircle className="text-lime-500 text-6xl mb-4"/>
		<h1 className="text-2xl text-gradient-500 font-bold mb-2">Email Confirmed!</h1>
		<p className="text-gray-300 mb-4 max-w-lg text-center">
			Thank you for verifying your email 🎉
			You can now sign in to the Book Store website 🙌
		</p>
		<a
			href="/signin"
			className={`
            text-gray-900 bg-gradient-to-r from-lime-200 via-lime-400 to-lime-500
            hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-lime-300
            dark:focus:ring-lime-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center
            me-2 mb-2
         `}
		>
			Back to Sign In
		</a>
	</>
);
