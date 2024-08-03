"use client"
import { signIn, signOut } from "next-auth/react"
import { useSession } from "next-auth/react"

export default function Login() {
    const { data: session } = useSession()

    // handles login logic
    async function handleLogin() {
        await signIn("google")
    }

    if (session) {
        return (
            <div>
                <p>You are already Signed in as {session.user.email}</p>
                <button 
                    onClick={() => signOut()}
                    className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400"
                >
                    Sign out
                </button>
                <a 
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    href="/"
                >
                    Home
                </a>
            </div>
        )
    }
    return (
    <div>
        <p>Log in to your account</p>
        <button 
            onClick={handleLogin}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
            Sign In with Google
        </button>
    </div>
    )
};