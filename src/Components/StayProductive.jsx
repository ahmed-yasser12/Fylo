function StayProductive() {
  return (
    <>
      <div className="conatiner my-10">
        <div className="  grid grid-cols-1    md:grid-cols-2 flex-col place-items-center ">
          <div>
            <img
              src="/src/assets/illustration-stay-productive.png"
              alt="stay-productive-img"
            />
          </div>
          <div className="max-w-full text-left">
            <h3 className="text-[35px] leading-[50px] font-bold">
              Stay productive, <br /> wherever you are
            </h3>
            <p className="my-5 opcaity-[0.7px] w-[500px] text-md">
              Never let location be an issue when accessing your files. Fylo has
              you covered for all of your file storage needs.
            </p>
            <p className="my-5 w-[500px] text-md">
              Securely share files and folders with friends, family and
              colleagues for live collaboration. No email attachments required.
            </p>
            <a href="/" className="border-b-2 w-fit  text-primary flex gap-3 items-center ">See how Fylo works <img src="/src/assets/icon-arrow.svg" className="w-[20px] h-[20px]" alt="" /> </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default StayProductive;
