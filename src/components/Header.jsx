import { FaSearch } from "react-icons/fa";
import newmovie from "../assets/images/logo1.png";
import { IoLocationOutline } from "react-icons/io5";

export default function Header() {
  return (
    <div className="flex items-center justify-between gap-5 text-white">
      <div className="flex items-center justify-start gap-3">
        <img src={newmovie} alt="logo" width="136px" height="30px" />
        <div className="flex items-center">
          <IoLocationOutline size={24} color="#FF0000" />
          <p className="flex flex-col">
            <span className="text-lg">Kozhikode</span>
            <span className="text-lg text-[#FFFFFF80]">Kerala</span>
          </p>
        </div>
      </div>
      <div className="flex items-center gap-10">
        {["New Movies", "Genre", "Country", "Movie", "Tv Series"].map(
          (item) => (
            <p className="flex items-center text-lg">{item}</p>
          )
        )}
        <button className="border-l pl-5">
          <FaSearch size={14} />
        </button>
      </div>
    </div>
  );
}
