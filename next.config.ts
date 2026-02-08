import type {NextConfig} from "next";

const nextConfig: NextConfig = {
	reactStrictMode: true,
	
	turbopack: {},
	
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "res.cloudinary.com"
			}
		]
	},
	
	async rewrites() {
		return [
			{
				source: "/api/:path*",
				destination: `${process.env.API_BASE_URL}/auth/api/v1/:path*`,
			},
			{
				source: "/api/:path*",
				destination: `${process.env.API_BASE_URL}/users/api/v1/:path*`,
			},
			{
				source: "/api/:path*",
				destination: `${process.env.API_BASE_URL}/books/api/v1/:path*`,
			}
		];
	}
};

export default nextConfig;
