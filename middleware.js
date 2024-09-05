export { default } from "next-auth/middleware"

export const config = {
    matcher: [
        /*
        * Match all request paths except for:
        * 1. The API route for file uploads (adjust this path if necessary)
        * 2. The Next.js static files, _next directory, favicon.ico, etc.
        */
        "/((?!api/uploadthing|_next/static|favicon.ico).*)",
    ],
};