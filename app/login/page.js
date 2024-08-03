"use client"
import { SessionProvider, signIn } from "next-auth/react"
import { useSession } from "next-auth/react"

export default function Login() {
    const { data: session } = useSession()

    // handles login when button pressed
    async function handleLogin() {
        await signIn("google")
    }

    if (session) {
        return (
            <div>
                <p>You are already logged in</p>
            </div>
        )
    }
    return (
    <div>
        <p>Log in to your account</p>
        <button onClick={handleLogin}>Sign In with Google</button>
    </div>
    )
};