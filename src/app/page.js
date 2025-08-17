"use client";
import { useState, useEffect } from "react";
import { usePatient } from "./context/PatientContext";
import patients from "@/data/patients.json";
import dossiers from "@/data/dossier.json";
import rendezvous from "@/data/rendezvous.json";
import recommandations from "@/data/recommandations.json";
import Header from "./components/Header";
export default function Home() {
  const { patientId, setPatientId } = usePatient();
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [selectedDossier, setSelectedDossier] = useState(null);
  const [lastAppointment, setLastAppointment] = useState(null);
  const [dailyRecommendation, setDailyRecommendation] = useState(null);

  useEffect(() => {
    if (patientId) {
      const patient = patients.find((p) => p.id === patientId);
      setSelectedPatient(patient);
      const dossier = dossiers.find((d) => d.patient_id === patientId);
      setSelectedDossier(dossier);

      const latestUpcomingAppointment = rendezvous
        .filter((r) => r.statut === "à venir" && r.patient_id === patientId)
        .sort((a, b) => new Date(a.date) - new Date(b.date))[0];
      setLastAppointment(latestUpcomingAppointment);

      const randomRecommendation =
        recommandations[Math.floor(Math.random() * recommandations.length)];
      setDailyRecommendation(randomRecommendation);
    }
  }, [patientId]);
console.log("Selected Patient:", selectedPatient);
console.log("Selected Dossier:", selectedDossier);
  if (!selectedPatient || !selectedDossier) return <div>Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white shadow-lg rounded-lg space-y-8">
      <Header patientId={patientId} />
      <h1 className="text-3xl font-bold text-center text-violet-600">
        {selectedPatient.nom}'s Medical Record
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-4">
          <p>
            <strong className="text-gray-800">Date de naissance :</strong>{" "}
            {new Date(selectedPatient.date_naissance).toLocaleDateString()}
          </p>
          <p>
            <strong className="text-gray-800">Adresse :</strong>{" "}
            {selectedPatient.adresse}
          </p>
          <p>
            <strong className="text-gray-800">Téléphone :</strong>{" "}
            {selectedPatient.telephone}
          </p>
          <p>
            <strong className="text-gray-800">Email :</strong>{" "}
            {selectedPatient.email}
          </p>
        </div>
      </div>

      {lastAppointment ? (
        <div className="bg-gray-100 p-6 rounded-md space-y-4">
          <h2 className="text-2xl font-semibold text-violet-600">
            Dernier rendez-vous
          </h2>
          <p>
            <strong className="text-gray-800">Type de rendez-vous:</strong>{" "}
            {lastAppointment.specialite}
          </p>
          <p>
            <strong className="text-gray-800">Date:</strong>{" "}
            {new Date(lastAppointment.date).toLocaleDateString()}
          </p>
          <p>
            <strong className="text-gray-800">Médecin:</strong> Dr.{" "}
            {lastAppointment.medecin}
          </p>
          <p>
            <strong className="text-gray-800">Location:</strong>{" "}
            {lastAppointment.lieu}
          </p>
        </div>
      ) : (
        <div className="bg-yellow-100 p-6 rounded-md space-y-4">
          <h2 className="text-2xl font-semibold text-violet-600">
            Aucun rendez-vous à venir
          </h2>
          <p className="text-gray-700">
            Vous n'avez aucun rendez-vous à venir pour le moment.
          </p>
        </div>
      )}

      {dailyRecommendation ? (
        <div className="bg-green-100 p-6 rounded-md space-y-4">
          <h2 className="text-2xl font-semibold text-violet-600">
            Votre recommandation de santé aujourd'hui
          </h2>
          <p className="text-gray-700">
            <strong>{dailyRecommendation.categorie}:</strong>{" "}
            {dailyRecommendation.conseil}
          </p>
        </div>
      ) : (
        <div className="bg-gray-200 p-6 rounded-md space-y-4">
          <h2 className="text-2xl font-semibold text-violet-600">
            No Health Tip Available
          </h2>
          <p className="text-gray-700">
            Please check back later for more recommendations.
          </p>
        </div>
      )}
    </div>
  );
}
