function GetStarted() {
  return (
    <>
      <section>
        <div className="conatiner ">
          <div className="bg-[#1c2230] max-w-full w-[860px] mx-auto   min-h-[280px] ">
            <h3 className="font-bold text-[30px] py-4">Get early access today </h3>
            <p className="w-[700px] max-w-full mb-4 tracking-[0.9px] mx-auto">
              It only takes a minute to sign up and our free starter tier is
              extremely generous. If you have any questions, our support team
              would be happy to help you.{" "}
            </p>
            <div className="flex items-center max-w-full justify-between gap-[30px] md:px-[60px]">
              <input
                type="email"
                name=""
                className="p-5 w-full md:flex-1 text-sm text-black font-medium  rounded-[30px] outline-none border-none pl-[30px]"
                placeholder="Johnexample@gmail.com"
                id=""
              />
              <button
                type="button"
                className="w-full md:w-[200px] bg-[#42b0d1] hover:bg-[#8cdae4] transition-all duration-200   w-[200px] h-[60px] rounded-md my-4"
              >
                Get Started For free
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default GetStarted;
