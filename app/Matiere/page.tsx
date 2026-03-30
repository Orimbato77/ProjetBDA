"use client";
import axios from "axios";
import { Matiere } from "../types/Matiere";
import { useEffect } from "react";
import { LuSearch, LuPen } from "react-icons/lu";
import { useRouter } from "next/navigation";
import { FaRegTrashCan } from "react-icons/fa6";
import { FaBook } from "react-icons/fa";
import { useRef, useState } from "react";

import { Navbar } from "../components/navbar";
export default function PageMatiere() {
  const modalRef = useRef<HTMLDialogElement>(null);
  const modalRefUpdate = useRef<HTMLDialogElement>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [formData, setFormData] = useState<Matiere>({
    numMatiere: undefined,
    design: "",
    coeff: 0,
  });
  const [matieres, setMatieres] = useState<Matiere[]>([]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const fillForm = (matiere: Matiere) => {
    setFormData({
      ...formData,
      numMatiere: matiere.numMatiere,
      design: matiere.design,
      coeff: matiere.coeff,
    });
  };

  const AjouterMatiere = async () => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/matieres/",
        formData,
      );
      location.reload()
      console.log(response);
    } catch (error: any) {
      console.log(error);
    }
  };

  const SupprimerNote = async (id: number) => {
    try {
      const response = await axios.delete(
        `http://127.0.0.1:8000/api/matieres/${id}/`,
      );
      location.reload()
      console.log(response);
    } catch (error: any) {
      console.log(error);
    }
  };

  const modifierNote = async (id: number, formData: Matiere) => {
    try {
      const response = await axios.patch(
        `http://127.0.0.1:8000/api/matieres/${id}/`,
        formData,
      );
      location.reload()
      console.log(response);
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    const fetchMatieres = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/api/matieres/");
        setMatieres(response.data);
        console.log(matieres);
      } catch (error: any) {
        console.error(error.message);
      }
    };

    fetchMatieres();
  }, []);

  return (
    <div className="w-full flex min-h-full ">
      <Navbar></Navbar>
      <dialog id="my_modal" ref={modalRef} className="modal">
        <div className="modal-box">
          <form method="dialog">
            {/* if there is a button in form, it will close the modal */}
            <button className="btn btn-sm bg-black/60 btn-circle absolute right-5 top-2">
              ✕
            </button>
            <h3 className="font-bold my-5 text-xl text-center">
              Nouvelle matière
            </h3>
            {JSON.stringify(formData)}
            <div className="w-full flex flex-col gap-5">
              <div className=" flex flex-col">
                <label htmlFor="" className="label">
                  Nom de la matière
                </label>
                <input
                  type="text"
                  className="input"
                  name="design"
                  onChange={(e) => handleChange(e)}
                  placeholder="Entrer le nom de la matière"
                />
              </div>
              <div className="flex flex-col">
                <label htmlFor="" className="label">
                  Coefficient
                </label>
                <input
                  type="text"
                  className="input"
                  name="coeff"
                  onChange={(e) => handleChange(e)}
                  placeholder="Entrer le coefficient"
                />
              </div>
              <h1 className="text-center">
                <button
                  className="btn btn-primary btn-wide"
                  onClick={() => AjouterMatiere()}
                >
                  Valider
                </button>
              </h1>
            </div>
          </form>
        </div>
      </dialog>
      <dialog id="my_modal2" ref={modalRefUpdate} className="modal">
        <div className="modal-box">
          <form method="dialog">
            {/* if there is a button in form, it will close the modal */}
            <button className="btn btn-sm bg-black/60 btn-circle absolute right-5 top-2">
              ✕
            </button>
            <h3 className="font-bold my-5 text-xl text-center">
              Modification sur la matière
            </h3>
            <div className="w-full flex flex-col gap-5">
              <div className=" flex flex-col">
                <label htmlFor="" className="label">
                  Nom de la matière
                </label>
                <input
                  type="text"
                  className="input"
                  value={formData.design}
                  name="design"
                  placeholder="Entrer le nom de la matière"
                  onChange={(e) => handleChange(e)}
                />
              </div>
              <div className="flex flex-col">
                <label htmlFor="" className="label">
                  Coefficient
                </label>
                <input
                  type="number"
                  className="input"
                  value={formData.coeff}
                  name="coeff"
                  placeholder="Entrer le coefficient"
                  onChange={(e) => handleChange(e)}
                />
              </div>
              <h1 className="text-center">
                <button
                  className="btn btn-warning btn-wide"
                  onClick={() => modifierNote(formData.numMatiere!, formData)}
                >
                  Modifier
                </button>
              </h1>
            </div>
          </form>
        </div>
      </dialog>
      <hr className="my-5 font-bold" />
      <div className="w-full bg-white p-10">
        <div className="w-full bg-gray-100 rounded-xl min-h-full p-10">
          <h1 className="text-xl font-bold flex items-center gap-3">
            <FaBook size={25}></FaBook>
            Liste des matières de l'école
          </h1>
          {/* {JSON.stringify(searchTerm)} */}
          <hr className="" />
          <div className="w-full flex justify-between">
            <label htmlFor="" className="input">
              <LuSearch size={20}></LuSearch>
              <input
                type="search"
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Rechercher"
              />
            </label>
            <button
              className="btn btn-neutral"
              onClick={() => modalRef.current?.showModal()}
            >
              Ajouter une note
            </button>
          </div>
          <div className="table my-10">
            <table className="table">
              <thead className="bg-gray-300">
                <tr>
                  <th>Numéro</th>
                  <th>Nom de la matière</th>
                  <th>Coefficient</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {matieres &&
                  matieres
                    .filter((matiere) => matiere.design.includes(searchTerm))
                    .map((matiere, key) => (
                      <tr key={key}>
                        <td> {matiere.numMatiere} </td>
                        <td> {matiere.design} </td>
                        <td> {matiere.coeff} </td>
                        <td className="space-x-2">
                          <button
                            className="btn btn-error"
                            onClick={() => SupprimerNote(matiere.numMatiere!)}
                          >
                            <FaRegTrashCan className="text-white" size={20} />
                            Supprimer
                          </button>
                          <button
                            className="btn btn-warning"
                            onClick={() => {
                              fillForm(matiere);
                              modalRefUpdate.current?.showModal();
                            }}
                          >
                            <LuPen className=" text-white" size={20} />
                            Modifier
                          </button>
                        </td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
