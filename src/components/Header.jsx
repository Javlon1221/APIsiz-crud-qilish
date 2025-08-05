import { Link, NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header className="border-b border-slate-700 sticky top-0 left-0  ">
      <nav
        className={`container mx-auto  flex gap-14 items-center duration-200 h-20`}
      >
        <Link to={"/"} className="text-xl font-bold">
          <span>EXAM</span>
        </Link>
        <ul className={`flex gap-4 e top-full left-0 `}>
          <li className="max-sm:px-3 ">
            <NavLink to={"/"}>Home</NavLink>
          </li>
          <li className="max-sm:px-3 ">
            <NavLink to={"/student"}>Student</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
