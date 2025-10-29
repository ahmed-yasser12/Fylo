function Landing() {
  return (
    <>
      <section className="bg-[#1c2230]">
        <div className="container ">
          <div className="custom-center pt-[200px] flex-col">
            <div>
              <img
                className="mx-auto z-0 mb-2 w-[700px] h-full"
                src="/src/assets/landing.png"
                alt="landing img"
              />
            </div>
            <div className="text-center text-white">
              <h1 className="text-[20px] md:text-[30px] font-bold">
                {" "}
                All your files in one secure location,
                <br /> accessible anywhere.
              </h1>
              <p className="text-lg px-[15px] opacity-[0.9] md:w-[600px] w-full mx-auto">
                Fylo stores all your most important files in one secure
                location. Access them wherever you need, share and collaborate
                with friends family, and co-workers.
              </p>
              <button type="button" className=" bg-[#42b0d1] hover:bg-[#8cdae4] transition-all duration-200   w-[200px] h-[60px] rounded-md my-4">Get Started</button>
            </div>
          </div>
        </div>
        <div className="w-full h-[200px]">
          <img src="/src/assets/bg-curvy-desktop.svg" className="w-full" alt="" />
        </div>
      </section>
    </>
  );
}

export default Landing;
