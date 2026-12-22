import Button from "../src/ui/Button";

function Group({
  title,
  description,
  btnText,
}: {
  title: string;
  description: string;
  btnText: string;
}) {
  return (
    <section className="py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-20 w-9/10 mx-auto">
        {/*img */}
        <div className="">
          <img src="about.png" alt="about" className="w-full" />
        </div>
        {/*text */}
        <div className="space-y-10">
          <p className="font-semibold text-center md:text-left text-gray-600 text-2xl lg:text-3xl">
            {title}
          </p>
          <p className="text-gray-700 text-center md:text-left md:text-lg lg:text-xl">
            {description}
          </p>
          <Button
            size="lg"
            className=" justify-self-center md:justify-self-end w-1/2"
          >
            {btnText}
          </Button>
        </div>
      </div>
    </section>
  );
}

export default Group;
