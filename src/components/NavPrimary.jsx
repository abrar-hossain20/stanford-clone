const NavPrimary = ({ whiteBg }) => {
  return (
    <div className="hidden mt-3 md:block w-full mx-auto">
      <ul
        className={`flex gap-10 justify-center text-xl font-semibold items-center ${whiteBg ? "text-black" : "text-white"}`}
      >
        <li>
          <a href="https://www.stanford.edu/academics/" className="nav-link">
            Academics
          </a>
        </li>
        <li>
          <a href="https://www.stanford.edu/research/" className="nav-link">
            Research
          </a>
        </li>
        <li>
          <a href="https://www.stanford.edu/health-care/" className="nav-link">
            Health Care
          </a>
        </li>
        <li>
          <a href="https://www.stanford.edu/campus-life/" className="nav-link">
            Campus Life
          </a>
        </li>
        <li>
          <a href="https://gostanford.com/" className="nav-link">
            Athletics
          </a>
        </li>
        <li>
          <a href="https://www.stanford.edu/admission/" className="nav-link">
            Admission
          </a>
        </li>
        <li>
          <a href="https://www.stanford.edu/about/" className="nav-link">
            About
          </a>
        </li>
        <li>
          <a href="https://news.stanford.edu/" className="nav-link">
            News
          </a>
        </li>
        <li>
          <a href="https://events.stanford.edu/" className="nav-link">
            Events
          </a>
        </li>
      </ul>
    </div>
  );
};

export default NavPrimary;
