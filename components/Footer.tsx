import { FaFacebook, FaLinkedin, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Link } from "react-router";

function Footer() {
  return (
    <footer className="bottom-0 px-10 md:px-20 pt-20 pb-10 grid gap-30 bg-[#0a0f29]">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-30">
        <div className="grid gap-6">
          <Link to="/">
            <img src="logo-light.png" alt="learny" className="" />
          </Link>
          <p className="text-white/50 font-medium lg:w-8/10">
            Our platform connects
            <span className="text-2xl text-white"> learners</span> with top{" "}
            <span className="text-2xl text-white">tutors</span>, providing
            high-quality educational content in various fields, from algorithms
            to web development. Learn at your own pace with expert guidance
          </p>
          <span className="text-2xl flex items-center gap-x-8 text-white">
            <FaFacebook />
            <FaLinkedin />
            <FaXTwitter />
            <FaYoutube />
          </span>
        </div>
        <div>
          <ul className="flex flex-col md:flex-row gap-15 text-white/50 font-medium">
            <li className="flex flex-col space-y-5">
              <Link to="/" className="hover:text-blue-800">
                Home
              </Link>
              <Link to="/" className="hover:text-blue-800">
                Contact Us
              </Link>
              <Link to="/" className="hover:text-blue-800">
                About Us
              </Link>
            </li>
            <li className="flex flex-col space-y-5">
              <Link to="/" className="hover:text-blue-800">
                Terms of Service
              </Link>
              <Link to="/" className="hover:text-blue-800">
                Privacy Policy
              </Link>
            </li>
            <li className="flex flex-col space-y-5">
              <Link to="/" className="hover:text-blue-800">
                Become a tutor
              </Link>
              <Link to="/" className="hover:text-blue-800">
                Get the app
              </Link>
              <p
                onClick={() => {
                  window.scroll({
                    top: 0,
                    left: 0,
                  });
                }}
                className="hover:text-blue-800 cursor-pointer"
              >
                Back to the top
              </p>
            </li>
          </ul>
        </div>
      </div>

      <p className="text-white/50">
        © {new Date().getFullYear()} TutorPlatform. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
