function Features() {
  return (
    <>
      <div className="container mt-5">
        <div className="w-[865px] mx-auto max-w-full ">
          <div className="text-white grid gap-[100px]  grid-cols-1 md:grid-cols-2 flex-col  text-center ">
            <div>
              <div>
                <img
                  className="w-[80px] h-[80px] mx-auto object-contain"
                  src="/src/assets/icon-access-anywhere.svg"
                  alt=""
                />
              </div>
              <h3 className="text-xl font-bold my-4 ">
                Access your files, anywhere
              </h3>
              <p>
                The ability to use a smartphone, tablet, or computer to access
                your account means your files follow you everywhere.
              </p>
            </div>
            <div>
              <div>
                <img
                  className="w-[80px] h-[80px] mx-auto object-contain"
                  src="/src/assets/icon-any-file.svg"
                  alt=""
                />
              </div>
              <h3 className="text-xl font-bold my-4 ">
                {" "}
                Security you can trust
              </h3>
              <p>
                factor authentication and user-controlled encryption are just a
                couple of the security features we allow to help secure your
                files.{" "}
              </p>
            </div>
            <div>
              <div>
                <img
                  className="w-[80px] h-[80px] mx-auto object-contain"
                  src="/src/assets/icon-collaboration.svg"
                  alt=""
                />
              </div>
              <h3 className="text-xl font-bold my-4 ">
                {" "}
                Real-time collaboration{" "}
              </h3>
              <p>
                Securely share files and folders with friends, family and
                colleagues for live collaboration. No email attachments
                required.
              </p>
            </div>
            <div>
              <div>
                <img
                  className="w-[80px] h-[80px] mx-auto object-contain"
                  src="/src/assets/icon-security.svg"
                  alt=""
                />
              </div>
              <h3 className="text-xl font-bold my-4 ">
                {" "}
                Store any type of file{" "}
              </h3>
              <p>
                Whether you're sharing holidays photos or work documents, Fylo
                has you covered allowing for all file types to be securely
                stored and shared{" "}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Features;
