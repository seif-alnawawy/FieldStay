import { useLocation } from "react-router";

export default function Header() {
  let { pathname } = useLocation();
  // Remove the leading slash and capitalize the first letter of the pathname
  pathname =
    pathname.substring(1).charAt(0).toUpperCase() + pathname.substring(2);

  return (
    <header className="flex justify-between items-center px-8 h-16.5 sm:h-18">
      <p>{pathname}</p>
      <p>user</p>
    </header>
  );
}
