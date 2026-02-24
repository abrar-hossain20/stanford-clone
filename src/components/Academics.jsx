import a1 from "../assets/a1.jpg";
import a2 from "../assets/a2.jpg";
import a3 from "../assets/a3.jpg";

const Academics = () => {
  return (
    <section className="relative z-20 bg-white py-16">
      <div className="max-w-11/12 mx-auto flex gap-12 flex-col">
        <div className="flex flex-col items-center gap-4">
          <h1 className="text-4xl md:text-5xl font-extrabold">Academics</h1>
          <p className="text-2xl text-center md:text-3xl md:max-w-4xl">
            Preparing students to make meaningful contributions to society as
            engaged citizens and leaders in a complex world
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-9">
          <div className="flex flex-col gap-4">
            <img src={a2} alt="" />
            <div className="flex flex-col gap-4 ">
              <h3 className="text-xl md:text-2xl font-extrabold">
                Undergraduate Education
              </h3>
              <p className="text-md md:text-xl font-light">
                Rich learning experiences that provide a broad liberal arts
                foundation and deep subject-area expertise
              </p>
              <a href="" className="text-blue-800">
                Undergraduate Education
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <img src={a3} alt="" />
            <div className="flex flex-col gap-4 ">
              <h3 className="text-xl md:text-2xl font-extrabold">
                Undergraduate Education
              </h3>
              <p className="text-md md:text-xl font-light">
                Rich learning experiences that provide a broad liberal arts
                foundation and deep subject-area expertise
              </p>
              <a href="" className="text-blue-800">
                Undergraduate Education
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <img src={a1} alt="" />
            <div className="flex flex-col gap-4 ">
              <h3 className="text-xl md:text-2xl font-extrabold">
                Undergraduate Education
              </h3>
              <p className="text-md md:text-xl font-light">
                Rich learning experiences that provide a broad liberal arts
                foundation and deep subject-area expertise
              </p>
              <a href="" className="text-blue-800">
                Undergraduate Education
              </a>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <h3 className="text-3xl text-center md:text-3xl font-bold">Seven schools in which to pursue your passions</h3>
          <ul className="flex flex-wrap justify-center gap-4 divide-x-2 divide-solid divide-black">
            <li className="pr-3 text-2xl text-blue-600">Medicine</li>
            <li className="pr-3 text-2xl text-blue-600">Law</li>
            <li className="pr-3 text-2xl text-blue-600">Engineering</li>
            <li className="pr-3 text-2xl text-blue-600">Humanities & Sciences</li>
            <li className="pr-3 text-2xl text-blue-600">Medicine</li>
            <li className="pr-3 text-2xl text-blue-600">Business</li>
            <li className="pr-3 text-2xl text-blue-600">Business</li>
          </ul>
        </div>
        <div className="flex justify-center">
          <button className="bg-[#b1040e] md:text-2xl text-white px-24 py-3.5 cursor-pointer hover:bg-[#97030c]">More about academics</button>
        </div>
      </div>
    </section>
  );
};

export default Academics;
