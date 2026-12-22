function Section({
  children,
  title,
  showLink = true,
}: {
  children: React.ReactNode;
  title: string;
  showLink?: boolean;
}) {
  return (
    <section className="py-10 space-y-10 w-9/10 mx-auto">
      <div className="flex justify-center md:justify-between items-center ">
        <p className="text-black text-2xl lg:text-3xl text-center md:text-start font-semibold">
          {title}
        </p>
        {showLink && (
          <p className="border-b text-blue-600 md:block hidden">Learn More</p>
        )}
      </div>

      {children}
    </section>
  );
}

export default Section;
