"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";
import BusinessTile from "../components/BusinessTile";
import LoadingSpinner from "../components/LoadingSpinner";

export default function Search() {
  const searchParams = useSearchParams();
  // Get the query parameter from the search params
  const query = searchParams.get("query");

  const [businesses, setBusinesses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch businesses based on the search query
  useEffect(() => {
    axios
      .get(`/api/db/businesses/?query=${query}`)
      .then((response) => {
        setBusinesses(response.data.data);
        setIsLoading(false);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [query]);

  return (
    <div>
      {/* <div className="text-5xl font-bold text-black">Search Page</div> */}
      <div className="mx-2 md:mx-0 mt-16 text-xl">
        <div className="mb-16 flex w-full items-center justify-between">
          {/* Search Result Text */}
          <div className="px-0 md:px-16 text-2xl">
            {query
              ? `Search results for: ${query}`
              : "No search query provided"}
          </div>
          {/* Buttons */}
          <div className="flex">
            {/* <button className="mr-4 rounded-full border border-black px-4 py-2 text-base font-light text-black shadow-md transition-shadow hover:shadow-lg md:text-2xl">
              Most Recent ↓
            </button> */}
            <button className="mr-1 md:mr-4 rounded-full border border-black px-4 py-2 text-base font-light text-black shadow-md transition-shadow hover:shadow-lg md:text-2xl">
              Above 3 ★ ↓
            </button>
            <button className="mr-0 md:mr-12 rounded-full border border-black px-4 py-2 text-base font-light text-black shadow-md transition-shadow hover:shadow-lg md:text-2xl">
              Any Campus↓
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="flex h-screen flex-col items-center pt-12">
            <LoadingSpinner/>
          </div>
        ) : (
          businesses.length > 0 ? (
            businesses.map((business) => (
              <BusinessTile key={business._id} business={business} />
            ))
          ) : (
            <div>No results found</div>
          )
        )}
 
      </div>
    </div>
  );
}
