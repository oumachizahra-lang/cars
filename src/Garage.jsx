/*import Car from "./Car";

function Garage() {
  const cars = [
    { id: 1, brand: "Peugeot", color: "red" },
    { id: 2, brand: "Renault", color: "blue" },
    { id: 3, brand: "Citroën", color: "green" }
  ];

  return (
    <div>
      <h1>Mon Garage</h1>

      {cars.map((car) => (
        <Car key={car.id} color={car.color}>
          {car.brand}
        </Car>
      ))}
    </div>
  );
}

export default Garage;*/
import React, { useState } from "react";

function Car({ color, brand, onDelete }) {
  return (
    <div className="bg-white shadow-lg rounded-2xl p-4 flex justify-between items-center hover:scale-[1.02] transition">
      <div>
        <h2 className="text-xl font-semibold">{brand}</h2>
        <p className="text-gray-500">
          Couleur : <span style={{ color }}>{color}</span>
        </p>
      </div>

      <button
        onClick={onDelete}
        className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition"
      >
        Supprimer
      </button>
    </div>
  );
}

export default function GarageApp() {
  const [cars, setCars] = useState([
    { id: 1, brand: "Peugeot", color: "red" },
    { id: 2, brand: "BMW", color: "blue" },
    { id: 3, brand: "Audi", color: "black" }
  ]);

  const [brand, setBrand] = useState("");
  const [color, setColor] = useState("#000000");

  const addCar = (e) => {
    e.preventDefault();
    if (!brand) return;

    const newCar = {
      id: Date.now(),
      brand,
      color
    };

    setCars([newCar, ...cars]);
    setBrand("");
  };

  const deleteCar = (id) => {
    setCars(cars.filter((car) => car.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">
           Mon Garage
        </h1>

        {/* Formulaire */}
        <form
          onSubmit={addCar}
          className="bg-white p-4 rounded-2xl shadow-md mb-6 flex gap-3"
        >
          <input
            type="text"
            placeholder="Marque (ex: Tesla)"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="w-12 h-12 border rounded-lg cursor-pointer"
          />

          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Ajouter
          </button>
        </form>

        {/* Liste */}
        <div className="space-y-4">
          {cars.length === 0 ? (
            <p className="text-center text-gray-500">Aucune voiture</p>
          ) : (
            cars.map((car) => (
              <Car
                key={car.id}
                brand={car.brand}
                color={car.color}
                onDelete={() => deleteCar(car.id)}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
