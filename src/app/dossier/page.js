"use client";
import { useState, useEffect } from "react";
import { usePatient } from "@/app/context/PatientContext"; // Import the custom hook for accessing the patientId
import patients from "@/data/patients.json"; // Import patient data
import dossierData from "@/data/dossier.json"; // Import dossier data
import Header from "@/app/components/Header"; // Import Header component

// Reusable component for displaying list sections
const SectionList = ({ title, items }) => (
  <div className="space-y-4">
    <h2 className="text-2xl font-semibold text-violet-600">{title}</h2>
    <ul className="list-disc pl-6 space-y-2 text-gray-700">
      {items.length === 0 ? (
        <li>Aucune information disponible</li>
      ) : (
        items.map((item, index) => <li key={index}>{item}</li>)
      )}
    </ul>
  </div>
);

export default function MedicalFile() {
  const { patientId } = usePatient(); // Get the patientId from context
  const [selectedDossier, setSelectedDossier] = useState(null);
  const [selectedPatient, setSelectedPatient] = useState(null);

  useEffect(() => {
    if (patientId) {
      const patient = patients.find((p) => p.id === patientId);
      setSelectedPatient(patient);
      const dossier = dossierData.find((d) => d.patient_id === patientId); // Filter dossier by patient_id
      setSelectedDossier(dossier);
    }
  }, [patientId]); // Re-run when patientId changes

  if (!selectedDossier) return <div>Chargement...</div>; // Show loading if dossier is not found

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white shadow-lg rounded-lg space-y-8">
      <Header />
      <h1 className="text-3xl font-bold text-center text-violet-600">
        Dossier médical de {selectedPatient.nom}
      </h1>

      {/* Medical History Section */}
      <SectionList
        title="Antécédents médicaux"
        items={selectedDossier.antecedents}
      />

      {/* Allergies Section */}
      <SectionList title="Allergies" items={selectedDossier.allergies} />

      {/* Ongoing Treatments Section */}
      <SectionList
        title="Traitements en cours"
        items={selectedDossier.traitements_en_cours}
      />

      {/* Medical History Log */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-violet-600">
          Historique médical
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          {selectedDossier.historique_médical.length === 0 ? (
            <li>Aucun historique médical disponible</li>
          ) : (
            selectedDossier.historique_médical.map((entry, index) => (
              <li key={index}>
                <strong>{new Date(entry.date).toLocaleDateString()}:</strong>{" "}
                {entry.consultation} - {entry.resultat}
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
