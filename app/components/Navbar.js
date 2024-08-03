import Link from "next/link";
import Image from "next/image";
import monash_logo from "@/assets/monash_logo.png";

export default function Navbar() {
  return (
    <div className="p-2 px-10 shadow bg-white">
      <nav className="flex flex-wrap justify-between max-w-[80%] m-auto">
        <Link href="/">
          <Image
            src={monash_logo}
            alt="Monash Uni Logo"
            width={40}
            height={40}
          ></Image>
        </Link>
        <div className="flex items-center gap-10 ">
          <Link href="/food" className="hover:border-b-2">
            Food
          </Link>
          <Link href="/drink" className="hover:border-b-2">
            Drinks
          </Link>
          <Link href="/signin" className="hover:border-b-2">
            Sign In
          </Link>
        </div>
      </nav>

      <div></div>
    </div>
  );
}
