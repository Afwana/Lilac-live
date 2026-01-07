import Header from "./Header";
import IMDBLogo from "../assets/images/imdb.png";
import { FaPlay } from "react-icons/fa";
import mainImage from "../assets/images/mainImage.png";
import Movies from "./Movies";

export default function MainView() {
  return (
    <div
      style={{
        background: `url(${mainImage})`,
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
      className="relative">
      <div className="absolute inset-0 bg-linear-to-r from-[#000000E5] to-[#00000000] z-10"></div>
      <div className="relative flex flex-col w-full h-full pt-10 px-24 text-white z-40">
        <Header />
        <div className="my-10 w-120 flex flex-col gap-6 py-10">
          <h2 className="font-medium text-7xl">Spider Man No Way Home</h2>
          <div className="flex items-center gap-2">
            <img src={IMDBLogo} alt="logo2" width={40} height={20} />
            <div className="text-[#FFFFFF66] text-sm flex items-centerjustify-between gap-3">
              <p>8.2 (12.827)</p>
              <p>.</p>
              <p>2021</p>
              <p className="border-l pl-2">1 hour 55 minutes</p>
              <p className="border-l pl-2">Sci-fi</p>
            </div>
          </div>
          <p className="text-base text-justify">
            Scelerisque sed ultricies tristique. Mi in vivamus aliquam varius eu
            felis. Id ultricies diam turpis mi tincidunt. Ut morbi sed urna
            tempor imperdiet eu scelerisque egestas. Interdum mi orci
            suspendisse in s...
          </p>
          <div className="flex items-center gap-4">
            <button className="py-4 px-8 rounded-2xl border border-[#FFFFFF99] text-white">
              Watch trailer
            </button>
            <button className="flex items-center justify-center gap-3 py-4 px-8 rounded-2xl bg-linear-to-b from-[#FF383C] to-[#F30005] text-white">
              <FaPlay /> <span>Watch now</span>
            </button>
          </div>
        </div>
      </div>
      <Movies />
    </div>
  );
}
