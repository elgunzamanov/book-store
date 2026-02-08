import {NextResponse} from "next/server";
import {cookies} from "next/headers";
import {ACCESS_TOKEN, CSRF_TOKEN} from "@/lib/configs/constant";

export async function GET() {
	const cookieStore = await cookies();
	const accessToken = cookieStore.get(ACCESS_TOKEN)?.value ?? null;
	const csrfToken = cookieStore.get(CSRF_TOKEN)?.value ?? null;
	return NextResponse.json({accessToken, csrfToken});
}
