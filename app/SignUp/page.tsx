"use client";
import Image from "next/image";
import Link from "next/link";

export default function SignUp() {
  return (
    <div className="relative min-h-screen w-full">
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-[500px]  rounded-lg p-10 shadow-md login text-white">
          <h1 className="mt-10 mb-5 text-4xl font-bold text-center ">
            SIGN UP
          </h1>
          <div className="w-full flex justify-evenly items-center ">
            <h1 className="mt-5  mb-5 text-lg">
              Already have an account?
            </h1>
            <Link className="hover:underline" href="/Login">Log In</Link>
          </div>
          <div className="my-5 flex flex-col">
            <label htmlFor="" className="label text-white">Identiant</label>
            <input type="text" className="input text-black" placeholder="Entrer votre indentifiant" />
          </div>
          <div className="my-5 flex flex-col">
            <label htmlFor="" className="label text-white">Mot de passe</label>
            <input type="password" className="input text-black" placeholder="Entrer votre mot de passe " />
          </div>
          <div className="my-5 flex flex-col">
            <label htmlFor="" className="label text-white">Confirmer le mot de passe</label>
            <input type="password" className="input text-black" placeholder="Confirmer votre mot de passe " />
          </div>
          <h1 className="text-center">

          <button className="btn btn-info btn-wide hover:translate-y-1 transition duration-600">SIGN UP</button>
          </h1>
        </div>  
      </div>
    </div>
  );
}
