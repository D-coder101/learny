import { RiGraduationCapLine } from "react-icons/ri";
import { Link } from "react-router";

interface ICoursesCard {
  title: string;
  description: string;
}

function CoursesCard({ title, description }: ICoursesCard) {
  return (
    <li className=" cursor-pointer rounded-4xl max-w-90 shadow-xl hover:shadow-2xl duration-300 transition-all">
      {/*img container */}
      <div className="relative">
        <img src="courses.png" className="w-full rounded-t-4xl" />
        <div className="absolute flex-center bg-white size-18 left-5 p-2 -translate-y-1/2 rounded-full">
          <span className="bg-blue-500 flex-center text-white text-3xl size-full p-2 rounded-full">
            <RiGraduationCapLine />
          </span>
        </div>
      </div>
      {/*content */}
      <div className="px-5 py-10 text-center space-y-3">
        <p className="font-medium text-lg">{title}</p>
        <p className="text-sm font-light text-gray-700">{description}</p>

        <div className="text-end text-sm">
          <Link to="/" className=" border-b text-blue-600">
            Learn More
          </Link>
        </div>
      </div>
    </li>
  );
}

export default CoursesCard;
