import Group from "../../components/Group";
import Learn from "../../components/Learn";

function About() {
  return (
    <section>
      <div className="relative">
        <img
          src="blue-clip.png"
          className="absolute -translate-y-1/3 size-50 -z-20"
        />
        <img
          src="blue-clip.png"
          className="absolute size-50 bottom-0 translate-y-1/2 -z-10 right-0 rotate-180"
        />

        <div className="relative space-y-10 w-7/10 mx-auto py-20">
          <p className="text-center text-2xl md:text-3xl lg:text-4xl font-medium">
            Connecting learners with world-class tutors for flexible, affordable
            education
          </p>
          <img
            src="ribbon.png"
            className="absolute top-0 translate-y-1/2 -left-4 -z-10"
          />
          <img
            src="ribbon.png"
            className="absolute rotate-180 -translate-y-full -right-4"
          />
        </div>
      </div>

      <div className="space-y-5 w-9/10 mx-auto bg-white shadow-2xl p-10 mb-20 rounded-lg z-20">
        <p className="font-semibold text-2xl md:text-3xl lg:text-4xl">
          About Learnhouz
        </p>
        <p className="font-light text-sm md:text-lg lg:text-xl text-gray-700">
          At LearnHouz, we believe in democratizing education. Our platform
          connects learners with expert tutors across the globe, providing
          access to knowledge that’s flexible, affordable, and engaging. Whether
          you’re here to gain new skills or share your expertise, LearnHouz is
          designed to meet your educational needs.”
        </p>
      </div>

      <Group
        title="Our Mission"
        description="Our mission is to make learning accessible to everyone, everywhere. By connecting learners with tutors, we aim to create a platform that supports growth and development for people from all walks of life."
        btnText="Learn More"
      />

      <Learn />
    </section>
  );
}

export default About;
