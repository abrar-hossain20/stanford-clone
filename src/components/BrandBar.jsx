import { FaSearch } from "react-icons/fa";

const BrandBar = ({ whiteBg }) => {
  return (
    <div
      className={` md:block transition-colors duration-300 ${whiteBg ? "bg-[#b1040e]" : "bg-transparent"}`}
    >
      <div
        className={`flex items-center justify-between max-w-11/12 mx-auto text-white`}
      >
        <a className="text-2xl font-serif " href="https://www.stanford.edu/">
          Stanford University
        </a>
        <nav className="hidden md:flex items-center text-lg">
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
          <button
            className={`ml-7 flex justify-center items-center gap-1 bg-transparent cursor-pointer p-3 ${whiteBg ? "hover:bg-[#82050d]" : "hover:bg-[#b1040e]"}`}
          >
            <FaSearch />
            <p>Search</p>
          </button>
        </nav>
      </div>
    </div>
  );
};

export default BrandBar;
