'use client'
import { AiOutlineSearch } from "react-icons/ai";
import { useSearchParams, useRouter } from 'next/navigation';

export default function SearchBar() {
  const searchParams = useSearchParams(); 
  const router = useRouter(); 

  function handleSearch(event, term) {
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

  return (
    <div>
      <div className="relative">
        {/* Search icon */}
        <AiOutlineSearch
          size={20}
          className="absolute top-1/2 left-2 dark:text-black -translate-y-1/2"
        />

        {/* Search input */}
        <input
          placeholder="Search"
          className="pl-8 py-1 pr-2 sm:w-[300px] md:w-[430px] focus:outline-none focus:ring-2 focus:ring-white rounded-full border border-black placeholder:text-md dark:text-black"
          onKeyDown={(e) => {
            handleSearch(e, e.target.value);
          }}
          defaultValue={searchParams.get('query')?.toString()}
        />
      </div>
    </div>
  );
}
