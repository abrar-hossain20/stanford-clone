import BrandBar from "./BrandBar";
import NavPrimary from "./NavPrimary";

const Navbar = () => {
  
  return <div className="fixed left-0 w-full top-0 z-50 ">
    <BrandBar></BrandBar>
    <NavPrimary></NavPrimary>
  </div>;
};

export default Navbar;
