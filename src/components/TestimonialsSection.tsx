const testimonials = [
  {
    avator: "/mike.jpg",
    name: "Steve kal",
    content:
      "I found my dream job within two weeks of signing up on Recruit. The platform made the whole process so easy and stress-free.",
    title: "Founder of CSK",
  },
  {
    avator: "/eben.jpg",
    name: "E. Mask",
    content:
      "The personalized job recommendations on Recruit were spot on. I applied for five jobs and received three interview invites in just a few.",
    title: "Businessesman",
  },
  {
    avator: "/enoch.jpg",
    name: "Ronaldo",
    content:
      "The smart filters and applicant tracking features on Recruit have significantly streamlined our hiring process.",
    title: "CEO of TRD",
  },
  {
    avator: "/david.png",
    name: "Messi",
    content:
      "I was able to find a remote position that suited my needs perfectly. Recruit made my job search incredibly efficient",
    title: "Businessesman",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-20">
      <div className="flex flex-col items-center gap-5">
        <div className="poster w-fit px-5 py-2 rounded-full text-[18px] border border-gray-300 bg-white">
          TESTIMONIALS
        </div>
        <h1 className="text-3xl mt-4 text-russian-violet">
          Insight from our users
        </h1>
        <p className="text-[16px] text-gray-600 max-w-2xl text-center">
          Highlighting authentic testimonials from users who found success with
          Recrutte.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 mt-16 gap-5 px-10">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="flex flex-col gap-7 bg-white px-5 py-8 rounded-2xl border border-gray-200"
          >
            <p className="leading-7 text-russian-violet">
              {testimonial.content}
            </p>
            <div className="flex gap-7 items-center">
              <img
                className="w-16 h-16 rounded-full"
                src={testimonial.avator}
                alt=""
              />
              <div>
                <h1 className="font-semibold">{testimonial.name}</h1>
                <p>{testimonial.title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
