import BrandBar from "./BrandBar";
import NavPrimary from "./NavPrimary";

const Navbar = () => {
  
  return <div className="bg-[#b1040e] fixed left-0 w-full top-0 z-50 md:bg-transparent ">
    <BrandBar></BrandBar>
    <NavPrimary></NavPrimary>
  </div>;
};

export default Navbar;
