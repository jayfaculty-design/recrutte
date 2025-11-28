import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router";

const HeroSection = () => {
  return (
    <section>
      <div className="flex items-center justify-between px-10 pt-20 pb-5">
        <div className="hero-1 flex flex-col gap-10 max-w-[600px]">
          <div className="poster w-fit px-5 py-2 rounded-full text-[18px] border border-gray-300 bg-white">
            ULTIMATE JOB FINDER
          </div>
          <h2 className="text-6xl font-medium leading-16 text-russian-violet">
            Find the perfect job that aligns with your passion.
          </h2>
          <p className="text-lg text-gray-600">
            Recruit brings you closer to your dream job with a platform designed
            to match your unique talents.
          </p>
          <Link
            className="bg-ultra-violet flex items-center gap-2 w-fit pl-5 pr-3 py-3 rounded-full text-white font-medium hover:bg-africa-violet/80 transition-all duration-300 ease-in-out"
            to="/contact"
          >
            Get Started
            <div className="bg-white text-ultra-violet p-2 rounded-full">
              <FiArrowRight />
            </div>
          </Link>
        </div>

        <div className="hero-2 pr-14">
          <img
            className="w-[400px] rounded-2xl"
            src="/advert.png"
            alt="advert"
          />
        </div>
      </div>

      <div className="p-10">
        <div className="flex rounded-4xl items-center justify-between px-10 pt-10 pb-5 gap-10 bg-russian-violet">
          <div className="bg-africa-violet rounded-4xl p-10 text-white flex flex-col gap-5">
            <h1 className="text-5xl">#1</h1>
            <h3 className="text-3xl">Recruitment</h3>
            <p className="text-sm">
              We are world’s #01 HR & Recruitment platform for any type of job
              seeker.
            </p>
          </div>
          {[
            {
              title: "6.5M+",
              description: "Tech professionals trust on Recrutte",
            },
            {
              title: "150k+",
              description: "Professionals hired yearly on Recrutte",
            },
            {
              title: "50k+",
              description: "Companies hire talents from Recrutte",
            },
          ].map((item, index) => (
            <div key={index} className="text-white flex flex-col gap-5">
              <h1 className="text-5xl">{item.title}</h1>
              <h3 className="text-sm">{item.description}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
