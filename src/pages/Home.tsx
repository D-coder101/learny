import Group from "../../components/Group";
import Hero from "../../components/Hero";
import Section from "../../components/Section";
import What from "../../components/What";
import OffersCard from "../../components/cards/OffersCard";
import Faculty from "../../components/Faculty";
import CoursesCard from "../../components/cards/CoursesCard";
import Learn from "../../components/Learn";
import { categories, reasons } from "../../placeholder-data";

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
      <Section title="Explore these offers">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 ">
          {Array.from({ length: 8 }, (_, i) => (
            <OffersCard key={i} />
          ))}
        </ul>
      </Section>
      <Faculty />
      <Section title="Why Choose Learnhouz" showLink={false}>
        <ul className="flex flex-col lg:flex-row items-center gap-10 justify-between">
          {reasons.map((reason, i) => (
            <CoursesCard {...reason} key={i} />
          ))}
        </ul>
      </Section>
      <Section title="Featured departments by categories" showLink={false}>
        <ul className="flex flex-col items-center md:items-start gap-10 flex-wrap md:flex-row justify-between">
          {categories.map(({ courses, title }, i) => (
            <li className="space-y-4" key={i}>
              <p className="text-2xl font-medium text-center md:text-start">
                {title}
              </p>

              {courses.map(({ name, numLearners }, i) => (
                <div className="space-y-1" key={i}>
                  <p className="text-blue-600 font-semibold text-center md:text-start">
                    {name}
                  </p>
                  <p className="font-light text-gray-700 text-sm text-center md:text-start">
                    {numLearners}
                  </p>
                </div>
              ))}
            </li>
          ))}
        </ul>
      </Section>
      <Learn />
    </div>
  );
}

export default Home;
