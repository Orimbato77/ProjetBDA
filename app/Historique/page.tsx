import { LuClock, LuSearch } from "react-icons/lu";

import { Navbar } from "../components/navbar";
export default function Historique() {
  return (
    <div className="w-full flex min-h-full ">
      <Navbar></Navbar>
      <hr className="my-5 font-bold" />
      <div className="w-full bg-white p-10">
        <div className="w-full bg-gray-100 rounded-xl min-h-full p-10">
          <h1 className="text-xl font-bold flex items-center gap-3">
            <LuClock size={25}></LuClock>
            Les opérations faites sur les notes
          </h1>
          <hr className="" />
          <div className="w-full flex justify-between">
            <label htmlFor="" className="input">
              <LuSearch size={20}></LuSearch>
              <input type="search" placeholder="Rechercher" />
            </label>
            <button className="btn btn-neutral">Ajouter une note</button>
          </div>
          <div className="table my-10">
            <table className="table">
              <thead className="bg-gray-300">
                <tr>
                  <th>Numéro</th>
                  <th>Type d'opération </th>
                  <th>Date de mise à jour </th>
                  <th>Numéro étudiant</th>
                  <th>Nom </th>
                  <th>Design </th>
                  <th>Ancienne note </th>
                  <th>Nouvelle note </th>
                  <th>Utilisateur </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>2</td>
                  <td>2</td>
                  <td>2</td>
                  <td>2</td>
                  <td>2</td>
                  <td>2</td>
                  <td>2</td>
                  <td>3</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>2</td>
                  <td>2</td>
                  <td>2</td>
                  <td>2</td>
                  <td>2</td>
                  <td>1</td>
                  <td>2</td>
                  <td>3</td>
                </tr>
                <tr>
                  <td>1</td>
                  <td>2</td>
                  <td>2</td>
                  <td>2</td>
                  <td>2</td>
                  <td>2</td>
                  <td>2</td>
                  <td>2</td>
                  <td>3</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
