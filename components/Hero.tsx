import Button from "../src/ui/Button";

function Hero() {
  return (
    <section className="relative h-[50vh] lg:h-[90vh]">
      {/*overlay content */}
      <div className="size-full absolute bg-black/75 flex flex-col gap-10 justify-end p-6 md:p-12">
        <div className="grid grid-cols-1 text-center md:text-left gap-y-3 md:w-6/10 lg:w-7/10">
          <p className="text-2xl md:text-3xl lg:text-5xl font-bold text-white">
            Learn, Teach, and Grow with the Best.
          </p>
          <p className="text-gray-400 text-xs lg:text-lg">
            Welcome to Learnhouz, A platform where learners access premium
            educational videos, and tutors share knowledge while earning. oin a
            platform that connects learners with expert tutors. Share your
            knowledge or gain new skills through high-quality video content.
          </p>

          <div className="flex mt-4 gap-5 justify-center md:justify-start">
            <Button size="lg" variant="secondary_outline">
              Become a tutor
            </Button>
            <Button size="lg">Become a learner</Button>
          </div>
        </div>
        {/*carousel indicator */}
        <div className="flex gap-2 items-center justify-center">
          <div className="size-2 rounded-full bg-white" />
          <div className="size-3 rounded-full bg-blue-700" />
          <div className="size-2 rounded-full bg-white" />
        </div>
      </div>
      {/*image */}
      <img src="hero-img.png" alt="hero" className="size-full object-cover" />
    </section>
  );
}

export default Hero;
