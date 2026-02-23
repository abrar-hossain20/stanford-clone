const Mission = () => {
  return (
    <section className="relative z-20 bg-white py-16">
      <div className="flex flex-col justify-between items-center gap-10 max-w-11/12 mx-auto">
        <h2 className="text-xl md:text-5xl font-extrabold">
          A Mission Defined by Possibility
        </h2>
        <p className="text-md md:text-4xl/13 font-extralight text-justify">
          At Stanford, our mission of discovery and learning is energized by a
          spirit of optimism and possibility that dates to our founding. Here
          you’ll find a place of intellectual expansiveness, wide-ranging
          perspectives, and freedom to explore new lines of thinking. Buzzing
          with ideas and innovation, approaching questions with openness and
          curiosity, pursuing excellence in all we do – this is Stanford.
        </p>
        <button className="bg-[#b1040e] md:text-2xl text-white w-4xl/2 px-24 py-3.5 cursor-pointer hover:bg-[#97030c]">
          More about Stanford
        </button>
      </div>
    </section>
  );
};

export default Mission;
