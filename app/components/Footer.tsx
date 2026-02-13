function Footer() {
  return (
    <footer className="text-center gap-10 md:gap-0 grid grid-cols-1 md:grid-cols-5 py-10 px-5 bg-zinc-100 dark:bg-zinc-900 shadow-2xl shadow-zinc-50">
      <div className="md:col-span-2 mx-auto">
        <h1 className="font-bold">Devlix</h1>
      </div>
      <div className="flex flex-col gap-1 items-center">
        <h4>SERVICE</h4>
        <ul>
          <li className="text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer hover:scale-105 duration-500">
            Insights
          </li>
          <li className="text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer hover:scale-105 duration-500">
            Contact Us
          </li>
        </ul>
      </div>
      <div className="flex flex-col gap-1 items-center">
        <h4>COMPANY</h4>
        <ul>
          <li className="text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer hover:scale-105 duration-500">
            About Us
          </li>
        </ul>
      </div>
      <div className="flex flex-col gap-1 items-center">
        <h4>LEGAL</h4>
        <ul>
          <li className="text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer hover:scale-105 duration-500">Privacy Policy</li>
          <li className="text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer hover:scale-105 duration-500">Terms & Conditions</li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
