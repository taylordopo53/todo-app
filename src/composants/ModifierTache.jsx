import React, { useState } from 'react';
import { IoCloseCircle } from "react-icons/io5";

const ModifierTache = ({ tache, modifierTache, closeModal }) => {
  const [titre, setTitre] = useState(tache.titre);
  const [description, setDescription] = useState(tache.description);
  const [dateEcheance, setDateEcheance] = useState(tache.dateEcheance);
  const [priorite, setPriorite] = useState(tache.priorite);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    modifierTache({
      ...tache,
      titre,
      description,
      dateEcheance,
      priorite
    });
    
    closeModal();
  };

  return (
    <div className="fixed top-0 left-0 flex items-center justify-center w-full h-full bg-gray-900 bg-opacity-50">
      <div className='absolute md:top-24 md:right-[500px] top-8 right-8'>
                <button onClick={closeModal} className=" text-white hover:text-gray-800 ">
                    <IoCloseCircle size={20}/>
                </button>
        </div>

        <div className='bg-white p-8 rounded-lg left-0 md:w-96'>
         <h2 className="text-2xl font-bold mb-4">Modifier une tâche</h2>
         <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="titre" className="block text-sm font-semibold mb-2">Titre de la tâche</label>
          <input type="text" id="titre" value={titre} onChange={(e) => setTitre(e.target.value)} className="w-full border-b-2" />
        </div>
        <div className="mb-4">
          <label htmlFor="description" className="block text-sm font-semibold mb-2">Description</label>
          <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} className="border rounded px-4 py-2 w-full" />
        </div>
        <div className="mb-4">
          <label htmlFor="dateEcheance" className="block text-sm font-semibold mb-2">Date d'échéance</label>
          <input type="date" id="dateEcheance" value={dateEcheance} onChange={(e) => setDateEcheance(e.target.value)} className="border rounded px-4 py-2 w-full" />
        </div>
        <div className="mb-4">
          <label htmlFor="priorite" className="block text-sm font-semibold mb-2">Priorité</label>
          <input type="text" id="priorite" value={priorite} onChange={(e) => setPriorite(e.target.value)} className="w-full border-b-2" />
        </div>
        <button type="submit" className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">Enregistrer les modifications</button>
      </form>

        </div>
      
    </div>
  );
};

export default ModifierTache;
