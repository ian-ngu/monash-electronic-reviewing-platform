import { AiOutlineSearch } from "react-icons/ai";

export default function SearchBar() {
  return (
    <div className="flex items-center">
      <AiOutlineSearch size={25} className="fixed pl-2 dark:text-black" />
      <input
        placeholder="Search"
        className="pl-7 py-1 flex-1 sm:w-[300px] md:w-[430px] focus:outline-none focus:ring-1 focus:ring-black rounded-full border border-black placeholder:text-sm dark:text-black"
      />
    </div>
  );
}
