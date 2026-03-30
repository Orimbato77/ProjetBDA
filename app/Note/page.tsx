"use client";
import axios from "axios";
import { Note } from "../types/Note";
import { NoteCreate } from "../types/NoteCreate";
import { Etudiant } from "../types/Etudiant";
import { AuditNote } from "../types/AuditNote";
import { LuNotebookPen, LuSearch, LuPen } from "react-icons/lu";
import { FaRegTrashCan } from "react-icons/fa6";
import { useEffect, useRef, useState } from "react";
import { Navbar } from "../components/navbar";
import { Matiere } from "../types/Matiere";
import { Toast, Toast_success } from "../components/toast";

export default function PageNote() {
  const modalRef = useRef<HTMLDialogElement>(null);
  const modalRefUpdate = useRef<HTMLDialogElement>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const [etudiants, setEtudiants] = useState<Etudiant[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [matieres, setMatieres] = useState<Matiere[]>([]);

  const [formData, setFormData] = useState<NoteCreate>({
    id: undefined,
    etudiant: 0,
    matiere: 0,
    note: 0,
  });

  const [formDataAudit, setFormDataAudit] = useState<AuditNote>({
    operationId: undefined,
    operation: "CREATED",
    etudiant: "",
    etudiantId: 0,
    design: "",
    old_data: 0,
    new_data: 0,
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const fillForm = (note: Note) => {
    setFormData({
      ...formData,
      id: note.id,
      etudiant: note.etudiant,
      matiere: note.matiere,
      note: note.note,
    });

    setFormDataAudit({
      ...formDataAudit,
      etudiant: note.etudiant_nom,
      etudiantId: note.id,
      design: note.matiere_design,
    });
  };

  const AjouterNote = async () => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/notes/",
        formData,
      );
      console.log(response);
    } catch (error: any) {
      console.log(error);
    }
  };

  // const response = await axios.delete(
  //   `http://127.0.0.1:8000/api/notes/${id}/`,
  // );
const SupprimerNote = async (id: number, note: Note) => {
  try {
    const newAuditData = {
      ...formDataAudit,
      operation: "DELETE",
      etudiant: note.etudiant_nom,
      etudiantId: note.id,
      design: note.matiere_design,
      old_data: null,
      new_data: note.note
    };

    // ✅ Utiliser newAuditData, pas formDataAudit
    const response_audit = await axios.post(
      "http://127.0.0.1:8000/api/audit/",
      newAuditData  // <-- ici
    );
    console.log(newAuditData)
    Toast_success.fire({ title: "Note supprimée" });
  } catch (error: any) {
    console.log(error);
  }
};

  const ModifierNote = async (id: number, formData: NoteCreate) => {
    try {
      const response = await axios.patch(
        `http://127.0.0.1:8000/api/notes/${id}/`,
        formData,
      );
      location.reload();
      console.log(response);
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [notesRes, etudiantsRes, matieresRes] = await Promise.all([
          axios.get("http://127.0.0.1:8000/api/notes/"),
          axios.get("http://127.0.0.1:8000/api/etudiants/"),
          axios.get("http://127.0.0.1:8000/api/matieres/"),
        ]);

        setNotes(notesRes.data);
        setEtudiants(etudiantsRes.data);
        setMatieres(matieresRes.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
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
              Nouvelle note
              {JSON.stringify(formDataAudit)}
            </h3>
            <div className="w-full flex flex-col gap-5">
              <div className=" flex flex-col">
                <label htmlFor="etudiant" className="label">
                  Nom de l'élève
                </label>
                <select
                  name="etudiant"
                  id="etudiant"
                  className="select w-full"
                  onChange={(e) => handleChange(e)}
                >
                  <option disabled={true}> Selectionner l'élève </option>
                  {etudiants &&
                    etudiants.map((etudiant, key) => (
                      <option value={etudiant.numEtudiant} key={key}>
                        {" "}
                        {etudiant.nom}{" "}
                      </option>
                    ))}
                </select>
              </div>
              <div className="flex flex-col">
                <label htmlFor="" className="label">
                  Nom de la matière
                </label>
                <select
                  name="matiere"
                  id=""
                  className="select w-full"
                  onChange={(e) => handleChange(e)}
                >
                  <option disabled={true}> Selectionner la matière</option>
                  {matieres &&
                    matieres.map((matiere, key) => (
                      <option value={matiere.numMatiere} key={key}>
                        {" "}
                        {matiere.design}{" "}
                      </option>
                    ))}
                </select>
              </div>
              <div className="flex flex-col">
                <label htmlFor="" className="label">
                  Note de l'elève
                </label>
                <input
                  type="number"
                  className="input"
                  placeholder="Entrer la note"
                  onChange={(e) => handleChange(e)}
                  name="note"
                />
              </div>
              <h1 className="text-center">
                <button
                  className="btn btn-primary btn-wide"
                  onClick={() => AjouterNote()}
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
              Modification de note
            </h3>
            <div className="w-full flex flex-col gap-5">
              <div className=" flex flex-col">
                <label htmlFor="etudiant" className="label">
                  Nom de l'étudiant
                </label>
                <select
                  name="etudiant"
                  id="etudiant"
                  className="select w-full"
                  onChange={(e) => handleChange(e)}
                >
                  <option value={formData.etudiant}>
                    {" "}
                    {formData.etudiant}{" "}
                  </option>
                </select>
              </div>
              <div className="flex flex-col">
                <label htmlFor="" className="label">
                  Nom de la matière
                </label>
                <select
                  name="matiere"
                  className="select w-full"
                  onChange={(e) => handleChange(e)}
                >
                  <option value={formData.matiere}> {formData.matiere} </option>
                </select>
              </div>
              <div className="flex flex-col">
                <label htmlFor="" className="label">
                  Note de l'elève
                </label>
                <input
                  type="number"
                  className="input"
                  placeholder="Entrer la note"
                  onChange={(e) => handleChange(e)}
                  value={formData.note}
                  name="note"
                />
              </div>
              <h1 className="text-center">
                <button
                  className="btn btn-warning btn-wide"
                  onClick={() => ModifierNote(formData.id!, formData)}
                >
                  Valider la modification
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
            <LuNotebookPen size={25}></LuNotebookPen>
            Liste des notes des étudiants
            <button className="btn btn-info" 
            
            >hello</button>
          </h1>
          <hr className="" />
          <div className="w-full flex justify-between">
            <label htmlFor="" className="input">
              <LuSearch size={20}></LuSearch>
              <input type="search" placeholder="Rechercher" />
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
                  <th>Numero</th>
                  <th>Note</th>
                  <th>Matière</th>
                  <th>Note</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {notes &&
                  notes.map((note, key) => (
                    <tr key={key}>
                      <td> {note.id} </td>
                      <td> {note.etudiant_nom} </td>
                      <td> {note.matiere_design} </td>
                      <td> {note.note} </td>
                      <td className="space-x-2">
                        <button
                          className="btn btn-error"
                          onClick={() => SupprimerNote(note.id!, note)}
                        >
                          <FaRegTrashCan className="text-white" size={20} />
                          Supprimer
                        </button>
                        <button
                          className="btn btn-warning"
                          onClick={() => {
                            fillForm(note);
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
