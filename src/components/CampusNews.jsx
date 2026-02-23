import div1Image from "../assets/div1.jpg";
import div2Image from "../assets/div2.jpg";
import div3Image from "../assets/div3.jpg";

const CampusNews = () => {
  return (
    <section className="py-10 relative z-10 bg-[#f4f4f4]">
      <div className="flex flex-col justify-between items-center gap-10 max-w-11/12 mx-auto py-10 relative z-10">
        <h2 className="text-md md:text-5xl font-extrabold">Campus News</h2>
        <p className="text-md md:text-3xl font-light">
          Stories about people, research, and innovation across the Farm
        </p>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-7">
          <div className="shadow-lg col-span-2 relative">
            <img src={div1Image} alt="" className="bg-cover bg-center " />
            <div className="absolute p-12 bottom-0 bg-black/40">
              <p className="text-white text-sm font-semibold">
                IN THE SPOTLIGHT
              </p>
              <h3 className="text-white md:text-3xl font-bold">
                Why research matters
              </h3>
            </div>
          </div>
          <div className="shadow-lg ">
            <img src={div2Image} alt="" />
            <div className="flex flex-col justify-center p-8 gap-2">
              <p className="text-[#820000]  font-semibold">ARTS & HUMANITIES</p>
              <h3 className="font-bold md:text-xl">
                <a
                  href="https://news.stanford.edu/stories/2026/02/history-medieval-origins-romance-love-valentines-day"
                  className="hover:text-[#006cb8]"
                >
                  Exploring the medieval roots of romance
                </a>
              </h3>
            </div>
          </div>
          <div className="shadow-lg">
            <img src={div3Image} alt="" />
            <div className="flex flex-col justify-center p-8 gap-2">
              <p className="text-[#820000]  font-semibold">ARTS & HUMANITIES</p>
              <h3 className="font-bold md:text-xl">
                <a
                  href="https://news.stanford.edu/stories/2026/02/history-medieval-origins-romance-love-valentines-day"
                  className="hover:text-[#006cb8]"
                >
                  Exploring the medieval roots of romance
                </a>
              </h3>
            </div>
          </div>
          <div className="shadow-lg">
            <img src={div2Image} alt="" />
            <div className="flex flex-col justify-center p-8 gap-2">
              <p className="text-[#820000]  font-semibold">ARTS & HUMANITIES</p>
              <h3 className="font-bold md:text-xl">
                <a
                  href="https://news.stanford.edu/stories/2026/02/history-medieval-origins-romance-love-valentines-day"
                  className="hover:text-[#006cb8]"
                >
                  Exploring the medieval roots of romance
                </a>
              </h3>
            </div>
          </div>
          <div className="shadow-lg">
            <img src={div3Image} alt="" />
            <div className="flex flex-col justify-center p-8 gap-2">
              <p className="text-[#820000]  font-semibold">ARTS & HUMANITIES</p>
              <h3 className="font-bold md:text-xl">
                <a
                  href="https://news.stanford.edu/stories/2026/02/history-medieval-origins-romance-love-valentines-day"
                  className="hover:text-[#006cb8]"
                >
                  Exploring the medieval roots of romance
                </a>
              </h3>
            </div>
          </div>
          <div className="shadow-lg col-span-2 relative">
            <img src={div1Image} alt="" className="bg-cover bg-center " />
            <div className="absolute p-12 bottom-0 bg-black/40">
              <p className="text-white text-sm font-semibold">
                IN THE SPOTLIGHT
              </p>
              <h3 className="text-white text-3xl font-bold">
                Why research matters
              </h3>
            </div>
          </div>
        </div>
        <button className="bg-[#b1040e]  md:text-2xl text-white px-24 py-3.5 cursor-pointer hover:bg-[#97030c]">
          More Campus News
        </button>
      </div>
    </section>
  );
};

export default CampusNews;
