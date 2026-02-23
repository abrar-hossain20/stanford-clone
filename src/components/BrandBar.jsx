import { FaSearch } from "react-icons/fa";

const BrandBar = () => {
  return (
    <div className="flex items-center justify-between max-w-11/12 mx-auto text-white ">
      <a className="text-2xl font-serif " href="https://www.stanford.edu/">
        Stanford University
      </a>
      <nav className="hidden md:flex items-center text-lg text-white">
        <ul className="flex gap-8 items-center">
          <div className="font-medium">Information for:</div>
          <li>
            <a
              href="https://www.stanford.edu/student-gateway/"
              className="brand-bar"
            >
              Students
            </a>
          </li>
          <li>
            <a
              href="https://www.stanford.edu/faculty-staff-gateway/"
              className="brand-bar"
            >
              Faculty &amp; Staff
            </a>
          </li>
          <li>
            <a href="http://parents.stanford.edu/" className="brand-bar">
              Families
            </a>
          </li>
          <li>
            <a href="https://visit.stanford.edu" className="brand-bar">
              Visitors
            </a>
          </li>
          <li>
            <a href="http://alumni.stanford.edu/" className="brand-bar">
              Alumni
            </a>
          </li>
        </ul>
        <button className="sm:block ml-7 flex justify-center items-center gap-1 bg-transparent hover:bg-[#b1040e] cursor-pointer p-3">
          <FaSearch />
          Search
        </button>
      </nav>
    </div>
  );
};

export default BrandBar;
