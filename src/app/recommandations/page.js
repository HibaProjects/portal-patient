"use client";
import { useState } from "react";
import recommandationsData from "@/data/recommandations.json"; // Importer les recommandations
import Header from "../components/Header";

// Composant pour afficher les recommandations filtrées
const RecommendationsList = ({ recommendations }) => (
  <div className="space-y-4">
    {recommendations.length === 0 ? (
      <p>Aucune recommandation disponible pour cette catégorie.</p>
    ) : (
      recommendations.map((rec, index) => (
        <div key={index} className="bg-gray-100 p-4 rounded-md">
          <p>{rec.conseil}</p>
        </div>
      ))
    )}
  </div>
);

export default function HealthRecommendations() {
  const [selectedCategory, setSelectedCategory] = useState("Tous"); // Catégorie sélectionnée
  const categories = ["Tous", "Sommeil", "Nutrition", "Activité physique", "Hydratation", "Stress"];

  // Filtrer les recommandations en fonction de la catégorie sélectionnée
  const filteredRecommendations =
    selectedCategory === "Tous"
      ? recommandationsData
      : recommandationsData.filter((rec) => rec.categorie === selectedCategory);

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white shadow-lg rounded-lg space-y-8">
      <Header />
      <h1 className="text-3xl font-bold text-center text-violet-600">Recommandations santé</h1>

      {/* Boutons de filtre */}
      <div className="flex space-x-4 justify-center">
        {categories.map((category) => (
          <button
            key={category}
            className={`px-4 py-2 rounded-md ${selectedCategory === category ? "bg-violet-600 text-white" : "bg-gray-200 text-gray-700"} hover:bg-violet-500`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Affichage des recommandations filtrées */}
      <RecommendationsList recommendations={filteredRecommendations} />
    </div>
  );
}
