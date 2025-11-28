import { Link } from "react-router";
import { jobs } from "../data/jobs";
import { FaGear } from "react-icons/fa6";
const Opportunities = () => {
  return (
    <section className="flex flex-col items-center justify-center gap-10 py-10 mt-10">
      <div className="flex flex-col items-center gap-5">
        <div className="poster w-fit px-5 py-2 rounded-full text-[18px] border border-gray-300 bg-white">
          TOP OPPORTUNITIES
        </div>
        <h1 className="text-3xl mt-4 text-russian-violet">
          Unlock Your Potential with Our Opportunities
        </h1>
        <p className="text-[16px] text-gray-600 max-w-2xl text-center">
          Encouraging users to explore widely sought-after positions that align
          with their ambitions.
        </p>
      </div>
      <div className="grid grid-cols-1 w-full sm:grid-cols-1 lg:grid-cols-1 gap-10 mt-7 px-10 pb-20">
        {jobs.slice(0, 4).map((opportunity, index) => (
          <Link
            to={`/careers/${opportunity.id}`}
            key={index}
            className="flex flex-row items-center justify-between px-10 py-5 gap-5 border border-gray-300 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06),_0px_6px_6px_-3px_rgba(0,0,0,0.06),0px_12px_12px_-6px_rgba(0,0,0,0.06),0px_24px_24px_-12px_rgba(0,0,0,0.06)] rounded-3xl"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <div className="bg-aquamarine w-10 h-10 rounded-full flex items-center justify-center">
                  <FaGear className="text-black" />
                </div>
                <p>{opportunity.company}</p>
              </div>
              <h2 className="text-3xl font-semibold text-russian-violet mt-3">
                {opportunity.title}
              </h2>

              <div className="flex gap-5 text-[18px] mt-5">
                <p className="w-fit px-5 py-2 rounded-full text-[18px] border border-gray-300 bg-white">
                  {opportunity.experience}
                </p>
                <p className="w-fit px-5 py-2 rounded-full text-[18px] border border-gray-300 bg-white">
                  {opportunity.jobType}
                </p>
                <p className="w-fit px-5 py-2 rounded-full text-[18px] border border-gray-300 bg-white">
                  Expert
                </p>
                <p className="w-fit px-5 py-2 rounded-full text-[18px] border border-gray-300 bg-white">{`${
                  opportunity.id === "senior-motion-graphics-designer"
                    ? "After Effects"
                    : "Adobe XD"
                } `}</p>
              </div>
            </div>

            <div>
              <p>{opportunity.annualSalary.replace(",000", "k")}/Yearly</p>
              <p>{opportunity.location}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Opportunities;
