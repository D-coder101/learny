import { NavLink, useLocation } from "react-router";

const links = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Contact Us", path: "/contact" },
];

function Navbar() {
  const { pathname } = useLocation();
  const isActiveStyle =
    "before:h-0.5 before:rounded-full before:transition-all before:duration-300 before:left-1/2 before:-translate-x-1/2 before:bg-blue-700 before:absolute before:bottom-0 ";

  return (
    <nav className="hidden md:block">
      <ul className="flex items-center gap-x-10">
        {links.map((link) => {
          const isActive = pathname === link.path;

          return (
            <li
              key={link.label}
              className={`relative text-sm hover:before:w-full lg:text-base font-medium ${isActive ? isActiveStyle + "before:translate-y-1 before:w-5/10" : "text-gray-400"}`}
            >
              <NavLink
                to={link.path}
                className={({ isActive, isPending }) =>
                  isActive
                    ? `${isActiveStyle} before:w-8/10`
                    : isPending
                      ? "my-pending-class"
                      : "relative"
                }
              >
                {link.label}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default Navbar;
