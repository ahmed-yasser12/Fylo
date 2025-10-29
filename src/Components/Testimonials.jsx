import React from "react";

function Testimonials() {
  return (
    <>
      <section className="py-[70px]">
        <div className="conatiner  relative py-10">
            <img src="/src/assets/bg-quotes.png" className="absolute  left-[39px] top-[5px]" alt="" />
          <div className="flex-col gap-[40px] relative z-20 max-w-full  grid grid-cols-1  lg:grid-cols-3  place-items-center">
            <div className="img1 bg-[#1c2230]  w-[400px] shadow-[8px_8px_1px_8px_#1c202c] p-4 rounded-sm">
              <p className="text-left  tracking-[0.8px] text-sm">
                Fylo has improved our team productivity by an order of
                magnitude. Since making the switch our team has become a
                well-oiled collaboration machine.
              </p>
              <div className="flex items-center gap-3 mt-4">
                <img
                  src="/src/assets/profile-1.jpg"
                  className="W-[100px] h-[100px] rounded-full"
                  alt="profile-1"
                />
                <div className="text-left">
                  <h5>Satish Patel</h5>
                  <p className="opacity-[0.9] ">Founder & CEO, Huddle</p>
                </div>
              </div>
            </div>
            <div className="img1 bg-[#1c2230] w-[400px] shadow-[8px_8px_1px_8px_#1c202c] p-4 rounded-sm">
              <p className="text-left tracking-[0.8px]  text-sm">
                Fylo has improved our team productivity by an order of
                magnitude. Since making the switch our team has become a
                well-oiled collaboration machine.
              </p>
              <div className="flex items-center gap-3 mt-4">
                <img
                  src="/src/assets/profile-2.jpg"
                  className="W-[100px] h-[100px] rounded-full"
                  alt="profile-1"
                />
                <div className="text-left">
                  <h5> Bruce McKenzie</h5>
                  <p className="opacity-[0.9]">Founder & CEO, Huddle</p>
                </div>
              </div>
            </div>
            <div className="img1 bg-[#1c2230] w-[400px] shadow-[8px_8px_1px_8px_#1c202c] p-4 rounded-sm">
              <p className="text-left tracking-[0.8px]  text-sm">
                Fylo has improved our team productivity by an order of
                magnitude. Since making the switch our team has become a
                well-oiled collaboration machine.
              </p>
              <div className="flex items-center gap-3 mt-4">
                <img
                  src="/src/assets/profile-3.jpg"
                  className="W-[100px] h-[100px] rounded-full"
                  alt="profile-1"
                />
                <div className="text-left">
                  <h5> Iva Boyd </h5>
                  <p className="opacity-[0.9]">Founder & CEO, Huddle</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Testimonials;
