"use client"

export default function Error() {
    return (
        <div>
            <p>Please use your monash account to sign in</p>
            <br/>
            <a 
                className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
                href="/signin"> Back to sign In </a>
        </div>
    )
};