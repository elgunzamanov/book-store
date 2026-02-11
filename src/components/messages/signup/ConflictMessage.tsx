import {FaExclamationTriangle} from "react-icons/fa";
import React from "react";

export const ConflictMessage = () => (
	<>
		<FaExclamationTriangle className="text-yellow-400 text-6xl mb-4"/>
		<h1 className="text-2xl text-gradient-500 font-bold mb-2">You have Already Verified your Email!</h1>
		<p className="text-gray-300 mb-4 max-w-lg text-center">
			Looks like you’ve already verified your email 🤔<br/>
			No need to do it again - you’re all set and will keep using Book Store website 👍
		</p>
		<a
			href="/signin"
			className={`
        text-white bg-gradient-to-r from-yellow-500 via-yellow-600 to-yellow-700
         hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-yellow-300
         dark:focus:ring-yellow-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center
         me-2 mb-2
      `}
		>
			Back to Sign In
		</a>
	</>
);
