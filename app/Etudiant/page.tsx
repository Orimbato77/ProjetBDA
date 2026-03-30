"use client";
import { Etudiant } from "../types/Etudiant";
import axios from "axios";
import { useState, useEffect, useRef } from "react";
import { LuUser, LuSearch, LuPen } from "react-icons/lu";
import { FaRegTrashCan } from "react-icons/fa6";
import { Navbar } from "../components/navbar";
export default function PageEtudiant() {
  const modalRef = useRef<HTMLDialogElement>(null);
  const modalRefUpdate = useRef<HTMLDialogElement>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [formData, setFormData] = useState<Etudiant>({
    numEtudiant: undefined,
    nom: "",
    moyenne: 1,
  });
  const [etudiants, setEtudiants] = useState<Etudiant[]>([]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const fillForm = (etudiant: Etudiant) => {
    setFormData({
      ...formData,
      numEtudiant: etudiant.numEtudiant,
      nom: etudiant.nom,
      moyenne: etudiant.moyenne,
    });
  };

  const AjouterEtudiant = async () => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/etudiants/",
        formData,
      );
      location.reload()
      console.log(response);
    } catch (error: any) {
      console.log(error);
    }
  };

  const SupprimerEtudiant = async (id: number) => {
    try {
      const response = await axios.delete(
        `http://127.0.0.1:8000/api/etudiants/${id}/`,
      );
      location.reload()
      console.log(response);
    } catch (error: any) {
      console.log(error);
    }
  };

  const ModifierEtudiant = async (id: number, formData: Etudiant) => {
    try {
      const response = await axios.patch(
        `http://127.0.0.1:8000/api/etudiants/${id}/`,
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
        const response = await axios.get(
          "http://127.0.0.1:8000/api/etudiants/",
        );
        setEtudiants(response.data);
        console.log(etudiants); // not matieres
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
              Nouvel(le) étudiant(e)
            </h3>
            <div className="w-full flex flex-col gap-5">
              <div className=" flex flex-col">
                <label htmlFor="" className="label">
                  Nom de l'Etudiant
                </label>
                <input
                  type="text"
                  className="input"
                  name="nom"
                  onChange={(e) => handleChange(e)}
                  placeholder="Entrer le nom de l'étudiant"
                />
              </div>
              <div className="flex flex-col">
                <label htmlFor="" className="label">
                  Moyenne
                </label>
                <input
                  type="number"
                  className="input"
                  name="moyenne"
                  onChange={(e) => handleChange(e)}
                  placeholder="Entrer la moyenne "
                />
              </div>
              <h1 className="text-center">
                <button
                  className="btn btn-primary btn-wide"
                  onClick={() => AjouterEtudiant()}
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
              Modification sur l'élève
            </h3>
            <div className="w-full flex flex-col gap-5">
              <div className=" flex flex-col">
                <label htmlFor="" className="label">
                  Nom de l'élève
                </label>
                <input
                  type="text"
                  className="input"
                  value={formData.nom}
                  name="nom"
                  placeholder="Entrer le nom de l'élève"
                  onChange={(e) => handleChange(e)}
                />
              </div>
              <div className="flex flex-col">
                <label htmlFor="" className="label">
                  Moyenne
                </label>
                <input
                  type="number"
                  className="input"
                  value={formData.moyenne}
                  name="moyenne"
                  placeholder="Entrer la moyenne"
                  onChange={(e) => handleChange(e)}
                />
              </div>
              <h1 className="text-center">
                <button
                  className="btn btn-warning btn-wide"
                  onClick={() =>
                    ModifierEtudiant(formData.numEtudiant!, formData)
                  }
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
            <LuUser size={25}></LuUser>
            Liste des étudiants de l'école
          </h1>
          <hr className="" />
          <div className="w-full flex justify-between">
            <label htmlFor="" className="input">
              <LuSearch size={20}></LuSearch>
              <input
                type="search"
                placeholder="Rechercher"
                onChange={(e) => setSearchTerm(e.target.value)}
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
                  <th>Nom de l'étudiant </th>
                  <th>Moyenne</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {etudiants &&
                  etudiants
                    .filter((etudiant) => etudiant.nom.includes(searchTerm))
                    .map((etudiant, key) => (
                      <tr key={key}>
                        <td> {etudiant.numEtudiant} </td>
                        <td> {etudiant.nom} </td>
                        <td> {etudiant.moyenne} </td>
                        <td className="space-x-2">
                          <button
                            className="btn btn-error"
                            onClick={() =>
                              SupprimerEtudiant(etudiant.numEtudiant!)
                            }
                          >
                            <FaRegTrashCan className="text-white" size={20} />
                            Supprimer
                          </button>
                          <button
                            className="btn btn-warning"
                            onClick={() => {
                              fillForm(etudiant);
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
