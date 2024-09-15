'use client'
import { AiOutlineSearch } from "react-icons/ai";
import { useSearchParams, useRouter } from 'next/navigation';
import { useState } from 'react';

export default function SearchBar() {
  const searchParams = useSearchParams(); 
  const router = useRouter(); 
  const [term, setTerm] = useState(searchParams.get('query') || '');

  function handleSearch(event) {
    if (event.key === 'Enter') {
      // Create a new URLSearchParams object from the current search params
      const params = new URLSearchParams(searchParams);
    
      // Handle the search term
      if (term) {
        params.set('query', term);
      } else {
        params.delete('query');
      }
    
      // Construct the new URL with the query parameter
      const searchPageUrl = `/search?${params.toString()}`;
    
      // Redirect to the search page with the query parameter
      router.replace(searchPageUrl);
    }
  }

  function handleSearchClick() {
    // Create a new URLSearchParams object from the current search params
    const params = new URLSearchParams(searchParams);
    
    // Handle the search term
    if (term) {
      params.set('query', term);
    } else {
      params.delete('query');
    }
  
    // Construct the new URL with the query parameter
    const searchPageUrl = `/search?${params.toString()}`;
  
    // Redirect to the search page with the query parameter
    router.replace(searchPageUrl);
  }

  return (
    <div>
      <div className="relative">
        {/* Search icon */}
        <AiOutlineSearch
          size={20}
          className="absolute top-1/2 left-2 dark:text-black -translate-y-1/2 cursor-pointer"
          onClick={handleSearchClick}
        />

        {/* Search input */}
        <input
          placeholder="Search"
          className="pl-8 py-1 pr-2 sm:w-[300px] md:w-[430px] focus:outline-none focus:ring-2 focus:ring-white rounded-full border border-black placeholder:text-md dark:text-black"
          onKeyDown={(e) => {
            handleSearch(e);
          }}
          defaultValue={searchParams.get('query')?.toString()}
          value={term} // Controlled input with the term state
          onChange={(e) => setTerm(e.target.value)} // Update state when user types
        />
      </div>
    </div>
  );
}
