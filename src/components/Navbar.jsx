import BrandBar from "./BrandBar";
import NavPrimary from "./NavPrimary";

const Navbar = ({ whiteBg }) => {
  return (
    <div
      className={`fixed left-0 w-full top-0 z-50 ${whiteBg ? "bg-white shadow-xl" : "bg-[#b1040e] md:bg-transparent"}`}
    >
      <BrandBar whiteBg={whiteBg} />
      <NavPrimary whiteBg={whiteBg} />
    </div>
  );
};

export default Navbar;
