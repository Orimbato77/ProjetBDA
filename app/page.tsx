'use client'
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation"

export default function Home() {
  const router = useRouter()
  useEffect(() => {
    router.push("/Login")
  }, [router])
  return (
    <div className="m-5" >
      <h1 className="text-xl font-bold">PAGE D'ACCEUIL</h1>
      <Link href="/Note" className="btn btn-soft btn-info" > hello </Link>
    </div>
  );
}
