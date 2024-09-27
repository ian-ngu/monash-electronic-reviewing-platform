"use client";
import Link from "next/link";
import Image from "next/image";
import monash_logo from "@/assets/monash_logo.png";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { useEffect, useState } from "react";
import SearchBar from "./SearchBar";
import { useSession, signOut, getSession } from "next-auth/react";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  // session data
  const { data: session, status } = useSession();

  const [menuOpen, setMenuOpen] = useState(false);
  const [userImageURL, setUserImageURL] = useState("");

  useEffect(() => {
    if (session) {
      setUserImageURL(session.user.image);
    }
  }, [session]);

  // Hamburger menu handler
  const handleNav = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <div className="w-full bg-black p-2 px-3 shadow dark:bg-slate-700">
      <nav className="m-auto flex justify-between lg:px-32">
        {/* Monash Icon */}
        <div className="flex flex-shrink-0 items-center gap-5">
          <Link href="/home">
            <Image
              src={monash_logo}
              alt="Monash Uni Logo"
              width={40}
              height={40}
            ></Image>
          </Link>

          <SearchBar />
        </div>

        {/* Navigation links */}
        <div className="hidden items-center gap-8 whitespace-nowrap px-4 md:flex">
          <Link
            href="/campus/Clayton"
            className="text-black hover:border-b-2 dark:text-white"
          >
            Clayton
          </Link>
          <Link
            href="/campus/Caulfield"
            className="text-black hover:border-b-2 dark:text-white"
          >
            Caulfield
          </Link>
          <Link
            href="/campus/Peninsula"
            className="text-black hover:border-b-2 dark:text-white"
          >
            Peninsula
          </Link>
          <Link
            href="/campus/Parkville"
            className="text-black hover:border-b-2 dark:text-white"
          >
            Parkville
          </Link>
          {/* user profile drop down */}
          {status === "loading" ? (
            <span className="text-gray-500 dark:text-gray-300">Loading...</span>
          ) : session ? (
            <Menu as="div" className="relative inline-block">
              <div>
                <MenuButton className="inline-flex w-full justify-center gap-x-1.5 shadow-sm">
                  {/* user profile image */}
                  {session ? (
                    <img
                      src={userImageURL}
                      alt="profile"
                      className="rounded-full object-contain"
                      width={40}
                      height={40}
                    />
                  ) : null}
                </MenuButton>
              </div>

              <MenuItems
                transition
                className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 transition data-[closed]:scale-95 data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100 data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in focus:outline-none"
              >
                <div className="py-1">
                  <MenuItem>
                    <a
                      onClick={() => router.push("/user_review")}
                      className="block cursor-pointer px-4 py-2 text-sm text-gray-700 data-[focus]:bg-gray-100 data-[focus]:text-gray-900"
                    >
                      Your Reviews
                    </a>
                  </MenuItem>
                  <MenuItem>
                    <a
                      onClick={() => signOut({ callbackUrl: "/" })}
                      className="block cursor-pointer px-4 py-2 text-sm text-gray-700 data-[focus]:bg-gray-100 data-[focus]:text-gray-900"
                    >
                      Sign Out
                    </a>
                  </MenuItem>
                </div>
              </MenuItems>
            </Menu>
          ) : (
            <Link
              href="/auth/signin"
              className="text-black hover:border-b-2 dark:text-white"
            >
              Sign In
            </Link>
          )}
        </div>

        {/* Hamburger menu icon */}
        <div
          onClick={handleNav}
          className="flex items-center px-3 text-white lg:hidden"
        >
          <AiOutlineMenu size={25} />
        </div>

        {/* Open/closes the burger menu */}
        <div
          className={
            menuOpen
              ? "fixed left-0 top-0 z-10 h-full w-[65%] bg-slate-600 p-10 shadow-md duration-500 ease-in sm:hidden"
              : "fixed left-[-100%] top-0 z-10 h-full w-[65%] p-10 duration-500 ease-in"
          }
        >
          {/* Close button for burger menu */}
          <div className="flex w-full items-center justify-end">
            <div onClick={handleNav}>
              <AiOutlineClose size={25} className="text-white" />
            </div>
          </div>

          {/* Navigation links */}
          <div className="flex flex-col gap-7 py-4 text-white">
            {/* user profile image */}
            {session ? (
              <img
                src={userImageURL}
                alt="profile"
                className="rounded-full object-contain"
                width={40}
                height={40}
              />
            ) : null}
            <Link href="/home" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
            <hr className="h-px border-0 bg-gray-200 dark:bg-gray-200"></hr>
            <Link href="/campus/Clayton" onClick={() => setMenuOpen(false)}>
              Clayton
            </Link>
            <Link href="/campus/Caulfield" onClick={() => setMenuOpen(false)}>
              Caulfield
            </Link>
            <Link href="/campus/Peninsula" onClick={() => setMenuOpen(false)}>
              Peninsulsa
            </Link>
            <Link href="/campus/Parkville" onClick={() => setMenuOpen(false)}>
              Parkville
            </Link>
            <hr className="h-px border-0 bg-gray-200 dark:bg-gray-200"></hr>
            {/* Sign In/ Sign out */}
            {status === "loading" ? (
              <span className="text-gray-500 dark:text-gray-300">
                Loading...
              </span>
            ) : session ? (
              <>
                <Link
                  href="/user_review"
                  onClick={() => setMenuOpen(false)}
                  className="text-black dark:text-white"
                >
                  Your Reviews
                </Link>
                <Link
                  href="/"
                  onClick={(e) => {
                    e.preventDefault(); // Prevent the default link behavior
                    signOut({ callbackUrl: "/" });
                  }}
                  className="text-black dark:text-white"
                >
                  Sign Out
                </Link>
              </>
            ) : (
              <Link
                href="/auth/signin"
                onClick={() => setMenuOpen(false)}
                className="text-black dark:text-white"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
}

/*
  This function get the session data from the server side and pass it to the client side as props
  used to fix bug when user data is not loaded sometime causing user profile image not to show
*/
export async function getServerSideProps(ctx) {
  const session = await getSession(ctx);
  if (!session) {
    return {
      props: {},
    };
  }
  const { user } = session;
  return {
    props: { user },
  };
}
