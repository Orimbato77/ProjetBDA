import Link from "next/link";
import { FaUserAlt, FaBook } from "react-icons/fa";
import { LuNotebookPen, LuDoorOpen, LuHouse, LuClock } from "react-icons/lu";

export function Navbar() {
  return (
    <div className="navbar w-72 flex justify-evenly flex-col py-5">
      <div className="navbar-start font-bold text-xl my-5 text-center mx-10">
        E-NOTE
      </div>
      <div className=" w-full flex flex-col gap-5 text-lg">
        <div className="w-full ">
          <Link href="/Matiere" className="nav-items">
            <LuHouse size={20}></LuHouse>
            Dashboard
          </Link>
        </div>
        
        <div className="w-full">
          <Link href="/Matiere" className="nav-items">
            <FaBook size={20}></FaBook>
            Matiere
          </Link>
        </div>
        <div className="w-full">
          <Link href="/Etudiant" className="nav-items">
            <FaUserAlt size={20}></FaUserAlt>
            Etudiant
          </Link>
        </div>
        <div className="w-full">
          <Link href="/Note" className="nav-items">
          <LuNotebookPen size={20} />
            Note
          </Link>
        </div>
        <div className="w-full">
          <Link href="/Historique" className="nav-items">
          <LuClock size={20} />
            Historique des notes
          </Link>
        </div>
        <button className="flex items-center p-2 gap-5 w-full text-lg text-white">          
          <LuDoorOpen size={30}></LuDoorOpen>
          Se déconnecter
        </button>
      </div>
    </div>
  );
}
