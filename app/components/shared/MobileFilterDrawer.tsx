"use client";

import {
  faAngleDown,
  faAngleUp,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

function MobileFilterDrawer({
  show,
  onClose,
}: {
  show: boolean;
  onClose: () => void;
}) {
  const [topFilter, setTopFilter] = useState(false);
  const [stateFilter, setStateFilter] = useState(false);
  const [tagFilter, setTagFilter] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();

  function updateParams(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());

    params.set(key, value);
    params.set("page", "1");

    router.push(`/blog?${params.toString()}`);
  }

  function updateTagParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());

    const values = params.getAll(key);

    if (values.includes(value)) {
      params.delete(key);
      values.filter((v) => v !== value).forEach((v) => params.append(key, v));
    } else {
      params.append(key, value);
    }

    params.set("page", "1");

    router.push(`/blog?${params.toString()}`);
  }

  return (
    <>
      {show && (
        <aside className="fixed z-100 inset-0 lg:hidden">
          <div className="p-5 border border-zinc-200  dark:border-zinc-800 bg-white dark:bg-black text-black dark:text-white">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold">Filters</h4>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900"
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>{" "}
            <div>
              <div>
                <button
                  className="font-bold"
                  onClick={() => setTopFilter(!topFilter)}
                >
                  <FontAwesomeIcon
                    icon={topFilter === true ? faAngleDown : faAngleUp}
                  />{" "}
                  Top
                </button>
                {topFilter && (
                  <div className="mt-3 space-y-2 text-sm">
                    {[
                      { label: "7 Days", value: "7" },
                      { label: "30 Days", value: "30" },
                      { label: "1 Year", value: "365" },
                      { label: "10 Years", value: "3650" },
                    ].map((item) => (
                      <label
                        key={item.value}
                        className="flex items-center gap-2 cursor-pointer text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white"
                      >
                        <input
                          type="radio"
                          name="top"
                          value={item.value}
                          onChange={() => updateParams("top", item.value)}
                          checked={searchParams.get("top") === item.value}
                          className="accent-indigo-600"
                        />
                        {item.label}
                      </label>
                    ))}
                  </div>
                )}
              </div>
              <hr className="my-5" />
              <div>
                <button
                  className="font-bold"
                  onClick={() => setStateFilter(!stateFilter)}
                >
                  <FontAwesomeIcon
                    icon={stateFilter === true ? faAngleDown : faAngleUp}
                  />{" "}
                  State
                </button>
                {stateFilter && (
                  <div className="mt-3 space-y-2 text-sm">
                    {[
                      { label: "All", value: "all" },
                      { label: "Fresh", value: "fresh" },
                      { label: "Rising", value: "rising" },
                    ].map((item) => (
                      <label
                        key={item.value}
                        className="flex items-center gap-2 cursor-pointer text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white"
                      >
                        <input
                          type="radio"
                          name="state"
                          value={item.value}
                          onChange={() => updateParams("state", item.value)}
                          checked={searchParams.get("state") === item.value}
                          className="accent-indigo-600"
                        />
                        {item.label}
                      </label>
                    ))}
                  </div>
                )}
              </div>
              <hr className="my-5" />
              <div>
                <button
                  className="font-bold"
                  onClick={() => setTagFilter(!tagFilter)}
                >
                  <FontAwesomeIcon
                    icon={tagFilter === true ? faAngleDown : faAngleUp}
                  />{" "}
                  Popular Tags
                </button>
                {tagFilter && (
                  <div className="my-1 space-y-2 text-sm">
                    {[
                      { label: "React", value: "react" },
                      { label: "JavaScript", value: "javascript" },
                      { label: "HTML", value: "html" },
                      { label: "CSS", value: "css" },
                      { label: "SQL", value: "sql" },
                    ].map((item) => (
                      <label
                        key={item.value}
                        className="flex items-center gap-2 cursor-pointer text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white"
                      >
                        <input
                          type="checkbox"
                          name="state"
                          value={item.value}
                          onChange={() => updateTagParam("tag", item.value)}
                          checked={searchParams
                            .getAll("tag")
                            .includes(item.value)}
                          className="accent-indigo-600"
                        />
                        {item.label}
                      </label>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </aside>
      )}
    </>
  );
}

export default MobileFilterDrawer;
