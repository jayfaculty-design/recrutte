import Button1 from "./Button1";

const Process = () => {
  return (
    <section className="px-10 ">
      <div className="flex flex-col items-center justify-center gap-10 py-10 mt-10">
        <div className="poster w-fit px-5 py-2 rounded-full text-[18px] border border-gray-300 bg-white">
          RECRUITMENT PROCESS
        </div>
        <h1 className="text-4xl font-medium text-russian-violet">
          Smooth process, outstanding achievements.
        </h1>
        <p className="text-[16px] text-gray-600 max-w-2xl text-center">
          Highlighting the smooth and efficient process from job search to
          landing a role.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border rounded-4xl items-center justify-between px-10 pt-10 pb-5 gap-10 bg-russian-violet ">
        {["profile.svg", "upload.svg", "schedule.svg"].map((step, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-between px-10 py-5 gap-10"
          >
            <img
              src={`/${step}`}
              alt={`Step ${index + 1}`}
              className="w-full h-full"
            />
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-semibold text-white">
                {index === 0
                  ? "Complete your profile"
                  : index === 1
                  ? "Directly CV upload"
                  : "Scheduling interview"}
              </h2>
              <p className="leading-7 text-[16px] max-w-2xl text-gray-400">
                {index === 0
                  ? "To increase your chances of attracting the attention of recruiters, it's important to upload  your portfolio"
                  : index === 1
                  ? "To enhance your chances of capturing the interest of recruiters, it's essential to upload your portfolio."
                  : "Here you can also schedule interview for your selected candidate who perfectly fit your posted job.  "}
              </p>
              {step === "schedule.svg" && (
                <Button1 label="Learn More" src="/contact" />
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Process;
