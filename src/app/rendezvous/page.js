"use client";
import { useState, useEffect } from "react";
import { usePatient } from "@/app/context/PatientContext"; // Import the custom hook
import rendezvous from "@/data/rendezvous.json"; // Import rendezvous data
import Header from "@/app/components/Header"; // Import Header component

export default function Appointments() {
  const { patientId } = usePatient(); // Get the patientId from context
  const [appointments, setAppointments] = useState([]); // Filtered appointments list
  const [filter, setFilter] = useState("Tous"); // Selected filter

  const formatDate = (dateString) => new Date(dateString).toLocaleDateString(); // Format date

  // Function to filter appointments by status
  const filterAppointments = () => {
    const patientAppointments = rendezvous.filter(
      (appointment) => appointment.patient_id === patientId // Filter by patient_id
    );

    if (filter === "À venir") {
      return patientAppointments.filter((appointment) => appointment.statut === "à venir");
    }
    if (filter === "Passés") {
      return patientAppointments.filter((appointment) => appointment.statut === "passé");
    }
    return patientAppointments; // All appointments for the patient
  };

  useEffect(() => {
    if (patientId) {
      setAppointments(filterAppointments()); // Update appointments when filter or patientId changes
    }
  }, [filter, patientId]); // Recalculate appointments when filter or patientId changes

  if (!patientId) {
    return <div>Patient ID is not available. Please select a patient.</div>; // Show message if no patientId
  }

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white shadow-lg rounded-lg space-y-8">
      {/* Filter section */}
      <Header />
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-center text-violet-600">Mes rendez-vous</h1>
        <div className="space-x-4">
          <button
            onClick={() => setFilter("Tous")}
            className={`px-4 py-2 rounded-md ${filter === "Tous" ? "bg-violet-600 text-white" : "bg-gray-200"}`}
          >
            Tous
          </button>
          <button
            onClick={() => setFilter("À venir")}
            className={`px-4 py-2 rounded-md ${filter === "À venir" ? "bg-violet-600 text-white" : "bg-gray-200"}`}
          >
            À venir
          </button>
          <button
            onClick={() => setFilter("Passés")}
            className={`px-4 py-2 rounded-md ${filter === "Passés" ? "bg-violet-600 text-white" : "bg-gray-200"}`}
          >
            Passés
          </button>
        </div>
      </div>

      {/* List of appointments */}
      <div className="space-y-4">
        {appointments.length === 0 ? (
          <p className="text-gray-700">Aucun rendez-vous trouvé.</p>
        ) : (
          appointments.map((appointment) => (
            <div key={appointment.id} className="bg-gray-100 p-4 rounded-md space-y-2">
              <p>
                <strong className="text-gray-800">Médecin :</strong> {appointment.medecin}
              </p>
              <p>
                <strong className="text-gray-800">Spécialité :</strong> {appointment.specialite}
              </p>
              <p>
                <strong className="text-gray-800">Date :</strong> {formatDate(appointment.date)}
              </p>
              <p>
                <strong className="text-gray-800">Lieu :</strong> {appointment.lieu}
              </p>
              <p>
                <strong className="text-gray-800">Statut :</strong> {appointment.statut}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
