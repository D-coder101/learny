function Contact() {
  return (
    <section>
      <div className="grid grid-cols-2 gap-10">
        <div className="p-10 space-y-2">
          <p className="text-5xl font-semibold">Contact Us</p>
          <p className="text-gray-700">
            We’d love to hear from you! Whether you have a question, feedback,
            or need support, feel free to reach out
          </p>
        </div>
        <div className="relative">
          <img src="contact.png" alt="contact" className="size-full " />
          {/*overlay*/}
          <div className="inset-0 space-y-4 p-10 flex flex-col justify-end bg-black/40 absolute">
            <p className="text-2xl md:text-3xl lg:text-5xl font-bold text-white">
              Reach out to us
            </p>
            <p className="text-white/60">
              We’d love to hear from you! Whether you have a question, feedback,
              or need support, feel free to reach out
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
