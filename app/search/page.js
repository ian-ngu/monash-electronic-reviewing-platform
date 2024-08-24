'use client'
import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from "react";
import axios from "axios";

export default function Search() {
    const searchParams = useSearchParams()
    // Get the query parameter from the search params
    const query = searchParams.get('query');

    const [businesses, setBusinesses] = useState([]);

    // Fetch businesses based on the search query
    useEffect(() => {
        axios
            .get(`/api/db/businesses/?query=${query}`)
            .then((response) => {
            setBusinesses(response.data.data);
            })
            .catch((error) => {
            console.log(error);
            });
    }, [query]);


    return (
        <div>
            <div className="text-5xl font-bold text-black">Search Page</div>
            <div className="text-xl mt-4">
                {query ? `Search results for: ${query}` : 'No search query provided'}
                {businesses.map((business) => {
                    return (
                        <div key={business._id}>
                            <div className="text-2xl font-bold text-black">{business.name}</div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}