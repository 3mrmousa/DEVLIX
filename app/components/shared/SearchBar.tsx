"use client";

import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import MobileFilterDrawer from "./MobileFilterDrawer";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function SearchBar() {
  const [show, setShow] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();


  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const q = String(formData.get("q") ?? "").trim();
    if(!q) return

    const params = new URLSearchParams(searchParams.toString());    

    params.set("q", q)

    params.set("page", "1")

    router.push(`/blog?${params.toString()}`)
  }

  const handleMobileFilter = () => {
    setShow(!show);
  };

  return (
    <section className="lg:w-1/2 mx-auto">
      <MobileFilterDrawer show={show} onClose={handleMobileFilter} />
      <form onSubmit={handleSubmit} className="relative">
        <input
          name="q"
          type="text"
          placeholder="Search..."
          className="
            w-full
            bg-white
            dark:bg-black
            p-3
            pl-12
            rounded-xl
            outline-none
            border
            text-zinc-900
            dark:text-zinc-100
            border-zinc-300
            dark:border-zinc-700
            focus:border-indigo-500
          "
        />
        <div
          className="
              absolute
              right-4
              top-1/2
              z-10
              -translate-y-1/2
              text-zinc-400
              cursor-pointer
              lg:hidden
            "
        >
          <button
            onClick={handleMobileFilter}
            type="button"
            className="md:hidden focus:bg-zinc-200 dark:focus:bg-zinc-800 bg-dark/10 border w-fit rounded-lg text-black dark:text-white text-sm p-1"
          >
            Filter
          </button>
        </div>
        <button
          type="submit"
          className="
            absolute
            left-4
            top-1/2
            z-10
            -translate-y-1/2
            text-zinc-400
            cursor-pointer
          "
        >
          <FontAwesomeIcon icon={faMagnifyingGlass} />
        </button>
      </form>
    </section>
  );
}

export default SearchBar;
