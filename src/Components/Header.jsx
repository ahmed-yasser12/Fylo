import { useEffect, useRef, useState } from "react";

function Header() {
    let headerScroll=useRef()
  const [lists, setlists] = useState(["Features", "Team", "Sign in"]);
  useEffect(() => {
    window.addEventListener("click",()=>{
        if(window.scrollY >100 ){
            headerScroll.current.style.background="#0c1524"
            headerScroll.current.style.padding="20px 0px "
        }else{
            headerScroll.current.style.background="transparent"
            headerScroll.current.style.padding="60px 0px "
        }
    })
  }, [])
  
  return (
    <header ref={headerScroll} className="  pt-[40px]  fixed top-0 left-0 w-full transition-all duration-400 z-40">
      <div className="flex container items-center justify-between gap-[30px] sm:gap-0 flex-col sm:flex-row">
        <div>
          <a href="/">
            <img src="/src/assets/logo.svg" alt="Logo img" />
          </a>
        </div>
        <nav>
          <ul className="flex items-center ">
            {lists.map((x) => (
              <li key={x}>
                {" "}
                <a
                  href={`/${x.toLowerCase()}`}
                  className="px-2 text-white hover:underline transition-all duration-200"
                >
                  {x}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
