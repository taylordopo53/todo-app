import React, { useState } from 'react';
import { FaArrowRightLong } from "react-icons/fa6";
import { IoCloseCircle } from "react-icons/io5";

const Modal = ({ closeModal, ajouterTache, tache }) => {
    // Utilisation du tache prop avec des valeurs par défaut pour éviter les erreurs si elle n'est pas fournie
    const [titre, setTitre] = useState(tache ? tache.titre : '');
    const [description, setDescription] = useState(tache ? tache.description : '');
    const [dateEcheance, setDateEcheance] = useState(tache ? tache.dateEcheance : '');
    const [priorite, setPriorite] = useState(tache ? tache.priorite : '');
    
    const handleSubmit = (e) => {
        e.preventDefault();
        if (titre && description && dateEcheance && priorite) {
            ajouterTache({
                titre,
                description,
                dateEcheance,
                priorite
            });
            closeModal();
        } else {
            alert('Veuillez remplir tous les champs.');
        }
    };

    return (
        <div className="fixed top-0 left-0 flex items-center justify-center w-full h-full bg-gray-900 bg-opacity-50">
            <div className='absolute md:top-24 md:right-[500px] top-8 right-8'>
                <button onClick={closeModal} className=" text-white hover:text-gray-800 ">
                    <IoCloseCircle size={20}/>
                </button>
            </div>
            <div className="bg-white p-8 rounded-lg left-0 md:w-96">
                <h2 className="text-2xl font-bold mb-4">Ajouter une tâche</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label htmlFor="titre" className="block text-sm font-semibold mb-2">Titre de la tâche <span className='text-red-600 font-bold'>*</span></label>
                        <input type="text" id="titre" value={titre} onChange={(e) => setTitre(e.target.value)} className=" w-full border-b-2 " placeholder='Entrer le titre' />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="description" className="block text-sm font-semibold mb-2">Faire une description <span className='text-red-600 font-bold'>*</span></label>
                        <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} className="border rounded px-4 py-2 w-full " placeholder='Entrer une description' />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="dateEcheance" className="block text-sm font-semibold mb-2">Date d'échéance <span className='text-red-600 font-bold'>*</span></label>
                        <input type="date" id="dateEcheance" value={dateEcheance} onChange={(e) => setDateEcheance(e.target.value)} className="border rounded px-4 py-2 w-full" />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="priorite" className="block text-sm font-semibold mb-2">Priorité <span className='text-red-600 font-bold'>*</span></label>
                        <input type="text" id="priorite" value={priorite} onChange={(e) => setPriorite(e.target.value)} className=" w-full border-b-2 " placeholder='Mettez la priorité' />
                    </div>
                    <button type="submit" className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 inline-flex ">Créer la tâche <FaArrowRightLong size={20} className='ml-2 mt-1'/></button>
                </form>
            </div>
        </div>
    );
};

export default Modal;
