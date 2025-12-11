import React, { useState, useEffect } from 'react';
import { BsArrowLeft, BsPencilFill } from "react-icons/bs";
import { Link } from 'react-router-dom';
import Modal from './Modal';
import Tache from './Tache';
import NavBar from './NavBar';
import SectionGauche from './SectionGauche';


const EnCours = ({ taches, ajouterNouvelleTache, supprimerTache, modifierTache, toggleEtatTache }) => {
    const [showModal, setShowModal] = useState(false);
    const [tachesEnCours, setTachesEnCours] = useState([]);

    const openModal = () => {
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
    };

    useEffect(() => {
        const enCours = taches.filter(tache => tache.etat === 'En cours');
        setTachesEnCours(enCours);
    }, [taches]);

    return (
        <div>
            <NavBar />
            <div className='flex justify-center'>
                <div className='top-0 bg-divleft hidden lg:flex section-gauche min-h-screen w-[20%]'>
                    <SectionGauche />
                </div>
                <div className='p-8 lg:w-[80%] w-full'>
                    <div className="flex justify-between items-center py-4 mx-auto px-4 ">
                        <p className='inline-flex'>
                            <Link to="/" className="flex items-center">
                                <BsArrowLeft size={20} />
                            </Link>
                            <span className="ml-4"><strong className='text-xl'>Mes tâches /</strong><span className='text-sm'>En cours</span></span>
                        </p>
                        <p className='inline-flex items-center'>
                            <span className="mr-2 text-sm md:flex hidden">Ajouter tâche</span>
                            <button className="bg-orange-200 p-1 items-center rounded-full">
                                <BsPencilFill size={20} className='text-orange-400' onClick={openModal} />
                            </button>
                        </p>
                    </div>
                    <Tache
                        taches={tachesEnCours}
                        ajouterNouvelleTache={ajouterNouvelleTache}
                        supprimerTache={supprimerTache}
                        modifierTache={modifierTache}
                        toggleEtatTache={(index) => {
                            const realIndex = taches.indexOf(tachesEnCours[index]);
                            toggleEtatTache(realIndex);
                        }}
                    />


                    {showModal && <Modal closeModal={closeModal} ajouterTache={ajouterNouvelleTache} />}
                </div>
            </div>
        </div>
    );
}

export default EnCours;
