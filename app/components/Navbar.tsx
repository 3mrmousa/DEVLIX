"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse } from "@fortawesome/free-regular-svg-icons";
import ThemeToggle from "./ThemeToggle";
import Link from "next/link";

function Navbar() {
  return (
    <header className="fixed top-5 left-0 w-full z-20 md:px-6 flex items-center justify-between">
      {/* Center Nav */}
      <nav
        className="mx-auto rounded-2xl md:px-5 py-2 text-sm
                bg-white text-black border border-black/10
                dark:bg-black dark:text-white dark:border-white/10"
      >
        <ul className="flex gap-5 items-center">
          <li className="cursor-pointer rounded-lg py-1 px-2 border border-transparent duration-300 hover:bg-gray-900 hover:border-gray-500 hover:text-white">
            <Link href="/">
              <FontAwesomeIcon icon={faHouse} />
            </Link>
          </li>

          <li className="h-5 border-l border-gray-700" />

          <li className="cursor-pointer rounded-lg py-1 px-2 border border-transparent duration-300 hover:bg-gray-900 hover:border-gray-500 hover:text-white">
            <Link href="/about">About</Link>
          </li>
          <li className="cursor-pointer rounded-lg py-1 px-2 border border-transparent duration-300 hover:bg-gray-900 hover:border-gray-500 hover:text-white">
            <Link href="/blog">Blog</Link>
          </li>

          <li className="h-5 border-l border-gray-700 md:hidden" />

          <li className="cursor-pointer md:hidden rounded-lg py-1 px-2 border border-transparent duration-300 hover:bg-gray-900 hover:border-gray-500 hover:text-white">
            <a>
              <ThemeToggle />
            </a>
          </li>
        </ul>
      </nav>

      {/* Right Button */}
      <div className="relative group">
        <a
          className="hidden md:block rounded-xl px-3 py-2 cursor-pointer
              bg-white text-black border border-black/10
              dark:bg-black dark:text-white dark:border-white/10"
        >
          <ThemeToggle />
        </a>
      </div>
    </header>
  );
}

export default Navbar;
