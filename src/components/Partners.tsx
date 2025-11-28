const Partners = () => {
  return (
    <section className="flex flex-col items-center justify-center gap-10 py-10">
      <div className="flex flex-col items-center gap-5">
        <div className="poster w-fit px-5 py-2 rounded-full text-[18px] border border-gray-300 bg-white">
          TRUSTED PARTNERS
        </div>
        <h1 className="text-3xl mt-4 text-russian-violet">
          Empowering Businesses with Top Talents
        </h1>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-20 mt-7">
        {["logo1.svg", "logo2.svg", "logo3.svg", "logo4.svg", "logo5.svg"].map(
          (logo, index) => (
            <img
              key={index}
              src={`/${logo}`}
              alt={`Partner ${index + 1}`}
              className="w-48 invert-50"
            />
          )
        )}
      </div>
    </section>
  );
};

export default Partners;
