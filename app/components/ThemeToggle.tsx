"use client";

import { faSun, faMoon } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { setTheme, resolvedTheme } = useTheme();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      {resolvedTheme === "dark" && (
        <FontAwesomeIcon
          icon={faSun}
          onClick={() => setTheme("light")}
          className="cursor-pointer"
        />
      )}

      {resolvedTheme === "light" && (
        <FontAwesomeIcon
          icon={faMoon}
          onClick={() => setTheme("dark")}
          className="cursor-pointer"
        />
      )}
    </>
  );
}

export default ThemeToggle;
