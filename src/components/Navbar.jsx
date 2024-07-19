import { useRef } from "react";
import { useGsapUpward } from '../Hooks/gsap';

const Navbar = () => {
  const logo = useRef(null);

  useGsapUpward(logo, 2.2);



  return (
    <div className="navbar wrapper">
      <div className="logo" ref={logo}>
          <img src="https://res.cloudinary.com/dvmuf6jfj/image/upload/v1720633150/Starbucks/22_xavkyq.png" alt="logo"/>
      </div>
    </div>
  );
};

export default Navbar;
