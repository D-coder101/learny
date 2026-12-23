import Button from "../src/ui/Button";

function Learn() {
  return (
    <section className="py-20 w-8/10 mx-auto flex flex-col lg:flex-row items-center justify-between gap-30">
      <div>
        <p className="font-medium text-3xl text-center md:text-start md:text-4xl">
          <span className="text-blue-600">Learn, </span>
          Teach, and Grow with the Best:{" "}
          <span className="font-normal text-sm md:text-base text-gray-700">
            Welcome to Learnhouz, A platform where learners access premium
            educational videos, and tutors share knowledge while earning. oin a
            platform that connects learners with expert tutors. Share your
            knowledge or gain new skills through high-quality video content
          </span>
        </p>
      </div>

      <Button size="lg" className="h-fit">
        Get Started
      </Button>
    </section>
  );
}

export default Learn;
