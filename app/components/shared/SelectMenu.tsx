"use client";
import { useState } from "react";

type Sort = "Latest" | "Top";

type props = {
  sort: Sort;
  setSort: (value: Sort) => void;
};

function SelectMenu({ sort, setSort }: props) {
  const list: string[] = ["Latest", "Top"];
  const [open, setOpen] = useState<boolean>(false);

  const choose = (item: Sort) => {
    setSort(item);
    setOpen(false);
  };

  return (
    <div className="relative flex flex-col justify-center items-center gap-1">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full cursor-pointer rounded-xl dark:text-black text-white dark:bg-white dark:hover:bg-zinc-50 bg-black hover:bg-zinc-900 px-3 py-2 text-left shadow-sm"
      >
        <span>{sort}</span>
      </button>
      {open && (
        <ul className="absolute z-50 mb-5 dark:bg-white bg-black rounded-xl dark:text-black text-white px-3 py-2">
          {list.map((item, index) => (
            <li
              className="cursor-pointer"
              key={item}
              onClick={() => choose(item as Sort)}
            >
              {item}
              {index != list.length - 1 && <hr className="my-1" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SelectMenu;
