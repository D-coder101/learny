import { Link } from "react-router";

function Logo() {
  return (
    <Link to="/">
      <img src="/logo.png" alt="learny" className="w-33" />
    </Link>
  );
}

export default Logo;
