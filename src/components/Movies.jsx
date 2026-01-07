import movie1 from "../assets/images/movie1.png";

export default function Movies() {
  return (
    <div className="relative">
      <div className="absolute inset-0 bg-linear-to-b from-[#A7001500] to-[#6C000D]"></div>
      <div className="relative flex items-center justify-center">
        <img src={movie1} alt="movie 1" width={176} height={234} />
      </div>
    </div>
  );
}
