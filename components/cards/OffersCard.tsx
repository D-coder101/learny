import { FaRegStar, FaStar } from "react-icons/fa";

function OffersCard() {
  return (
    <li className="p-4 hover:shadow-2xl duration-300 transition-all shadow border space-y-4 border-gray-200 cursor-pointer rounded-xl">
      {/*image */}
      <img src="offer.png" className="w-full rounded-xl" />
      <div className="space-y-1">
        {/*title */}
        <p className="font-semibold text-lg">
          CSC404- The concept of data analytics.......
        </p>
        {/*title */}
        <p className="text-gray-600">Tutor- Torres Dant</p>
        {/*ratings */}
        <p className="text-xs flex items-center gap-x-1">
          4.5&nbsp;
          <span className="text-yellow-400 flex gap-x-0.5">
            {Array.from({ length: 4 }, (_, i) => (
              <FaStar key={i} />
            ))}
            <FaRegStar />
          </span>
        </p>
        {/*price */}
        <p className="font-medium text-xl">₦20,000</p>
      </div>
    </li>
  );
}

export default OffersCard;
