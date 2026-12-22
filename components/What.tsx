function What() {
  return (
    <section className="relative text-center overflow-hidden">
      {/*clip images */}
      <img src="yellow-circle.png" className="absolute -top-1/2" />
      <img
        src="yellow-circle.png"
        className="absolute -bottom-1/2 right-0 rotate-180"
      />
      {/*content */}
      <div className="space-y-9 w-8/10 mx-auto py-14">
        <p className="font-semibold text-2xl md:text-3xl lg:text-4xl">
          What is Learnhouz?
        </p>
        <p className="text-gray-600 text-sm md:text-base lg:text-lg">
          LearnHouz is an online platform that connects learners with expert
          tutors through video-based content. Whether you're looking to acquire
          new skills or share your expertise, LearnHouz provides an easy and
          flexible way to access and deliver quality education.
        </p>
      </div>
    </section>
  );
}

export default What;
