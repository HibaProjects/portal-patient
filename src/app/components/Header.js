import { usePatient } from "../context/PatientContext"; 
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false); 
  const { patientId } = usePatient();  
  
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className="bg-violet-600 text-white p-4 rounded-md shadow-md">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">Patient Portal</h1>

        <button
          className="lg:hidden p-2 focus:outline-none"
          onClick={toggleMenu}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        {/* Desktop Menu */}
        <div className="hidden lg:flex space-x-6">
          <Link href="/" className="hover:text-gray-200">
            Accueil
          </Link>
          <Link
            href={`/rendezvous?patientId=${patientId}`}
            className="hover:text-gray-200"
          >
            Mes rendez-vous
          </Link>
          <Link
            href={`/dossier?patientId=${patientId}`}
            className="hover:text-gray-200"
          >
            Dossier médical
          </Link>
          <Link href="/recommandations" className="hover:text-gray-200">
            Recommandations santé
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden mt-4 space-y-4">
          <Link href="/" className="block hover:text-gray-200">
            Accueil
          </Link>
          <Link
            href={`/rendezvous?patientId=${patientId}`}
            className="block hover:text-gray-200"
          >
            Mes rendez-vous
          </Link>
          <Link
            href={`/dossier/${patientId}`}
            className="block hover:text-gray-200"
          >
            Dossier médical
          </Link>
          <Link href="/recommandations" className="block hover:text-gray-200">
            Recommandations santé
          </Link>
        </div>
      )}
    </nav>
  );
}
