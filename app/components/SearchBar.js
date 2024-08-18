import { AiOutlineSearch } from "react-icons/ai";

export default function SearchBar() {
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
        />
      </div>
    </div>
  );
}
