import { BsPatchCheck } from "react-icons/bs";
import { FaCheck } from "react-icons/fa6";
import Button1 from "./Button1";

import { RxAccessibility } from "react-icons/rx";

const JobProgress = () => {
  return (
    <section className="bg-russian-violet text-white py-20">
      <div className="flex items-center px-10 pr-16">
        <div className="flex flex-col gap-10 py-10">
          <BsPatchCheck className="text-5xl text-ultra-violet" />
          <h1 className="text-4xl w-[60%] leading-12">
            Increase your job success rate with Recrutte
          </h1>
          <p className="w-[50%]">
            In this free lesson, you will learn some job success factors and the
            job success strategies you need to succeed in the marketplace.
          </p>

          <div className="flex gap-14">
            {/* Job Finding */}
            <div className="flex flex-col gap-5">
              <h1 className="text-2xl">Job Finding</h1>
              <p className="flex items-center gap-3">
                <FaCheck />
                To increase impression
              </p>
              <p className="flex items-center gap-3">
                <FaCheck />
                Get skilled jobs
              </p>
            </div>

            {/* Matched Skills */}
            <div className="flex flex-col gap-5">
              <h1 className="text-2xl">Matched Skills</h1>
              <p className="flex items-center gap-3">
                <FaCheck />
                Experienced job hunter
              </p>
              <p className="flex items-center gap-3">
                <FaCheck />
                Intern opportunities
              </p>
            </div>
          </div>
        </div>

        <div>
          <img
            src="/success.png"
            className="rounded-3xl w-750px] h-[450px]"
            alt=""
          />
        </div>
      </div>

      <div className="flex items-center px-10 gap-14 py-10">
        <img className="w-[500px] rounded-3xl" src="/advert-2.png" alt="" />
        <div className="flex flex-col gap-8">
          <RxAccessibility className="text-6xl text-ultra-violet" />
          <h1 className="text-4xl w-[90%] leading-12">
            Join the best companies to work for today!
          </h1>
          <p className="w-[90%]">
            Find great places to work. Get access to millions of company
            reviews. Company name or job title. Find Companies. Do you want to
            search for salaries?
          </p>
          <Button1 label="Learn More" src="/about" />
        </div>
      </div>
    </section>
  );
};

export default JobProgress;
