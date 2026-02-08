import Image from "next/image";
import React, {FC} from "react";

interface ResponsiveImageProps {
	src?: string;
	alt?: string;
	width?: number;
	height?: number;
}

const ResponsiveImage: FC<ResponsiveImageProps> = ({src, alt, width, height}) => {
	if (!src) return null;

	return (
		<div className="relative">
			<div className="overflow-hidden">
				<Image
					src={src}
					alt={alt ?? "Image"}
					className="border border-gray-200 rounded-xl dark:border-gray-800"
					{...(width && height
						? {width, height}
						: {fill: true, style: {objectFit: "cover"}})}
				/>
			</div>
		</div>
	);
};

export default ResponsiveImage;
