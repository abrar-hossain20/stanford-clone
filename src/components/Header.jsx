import { FaAngleDown } from "react-icons/fa";
import HeroImage from "../assets/Hero.jpg";

const Header = () => {
  return (
    <header
      className="sticky top-0 z-0 bg-cover bg-center bg-no-repeat h-screen w-full flex justify-between items-center flex-col"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 1), rgba(0, 0, 0, 0)), url(${HeroImage})`,
      }}
    >
      <div>{/* false div needed for flex working */}</div>
      <p className="text-white text-9xl font-serif">Stanford</p>
      <button className="w-full text-white bg-red-700 text-2xl font-medium py-2 flex justify-center items-center gap-1">
        Explore Stanford <FaAngleDown />
      </button>
    </header>
  );
};

export default Header;
