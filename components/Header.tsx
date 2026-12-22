import Button from "../src/ui/Button";
import Logo from "./Logo";
import Navbar from "./Navbar";

function Header() {
  return (
    <header className="bg-white shadow py-5 top-0 left-0 sticky z-50">
      <div className="mx-auto w-[95%] md:max-w-350 flex items-center justify-between">
        <Logo />
        <Navbar />
        <div className="md:flex gap-2 hidden">
          <Button size="md" variant="primary_invert">
            Login
          </Button>
          <Button size="md">Sign up</Button>
        </div>
      </div>
    </header>
  );
}

export default Header;
