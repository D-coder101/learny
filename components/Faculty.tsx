import { IoIosArrowForward } from "react-icons/io";

function Faculty() {
  return (
    <div className="relative my-10 h-100 bg-black">
      {/*clip images */}
      <img src="v-clip.png" className="absolute z-10" />
      <img
        src="v-clip.png"
        className="absolute right-0 z-10 rotate-180 bottom-0"
      />
      {/*faculty banner img */}
      <img src="faculty.png" className="size-full" />
      {/*overlay content */}
      <div className="absolute inset-0 flex-center bg-black/50">
        <div className="text-white text-center space-y-10 w-1/2">
          <p className="text-5xl font-semibold">Faculty of Science</p>
          <p className="font-light leading-8">
            Delve into courses that cover biology, chemistry, physics, and more,
            designed to expand your understanding of the natural world.
          </p>
        </div>
      </div>
      {/*navigator */}
      <span className="border -translate-y-1/2 absolute p-3.5 border-white/50 text-white top-1/2 right-10 rounded-xl flex-center">
        <IoIosArrowForward />
      </span>
    </div>
  );
}

export default Faculty;
