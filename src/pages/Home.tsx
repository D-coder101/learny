import Group from "../ui/Group";
import Hero from "../ui/Hero";
import Section from "../ui/Section";
import What from "../ui/What";

function Home() {
  return (
    <div>
      <Hero />
      <What />
      <Group
        title="About Us"
        description="At LearnHouz, we believe in the power of knowledge and its ability
            to transform lives. Our mission is to create a learning ecosystem
            where anyone, anywhere can gain new skills, and tutors can share
            their expertise with the world."
        btnText="Learn More"
      />
      <Section />
    </div>
  );
}

export default Home;
