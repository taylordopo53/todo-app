import React, { useState } from 'react';
import { BsArrowLeft, BsPencilFill, BsPatchExclamationFill, BsArrowDown } from "react-icons/bs";
import { Link } from 'react-router-dom';
import Modal from './Modal'; 
import ModifierTache from './ModifierTache';
import { MdReceiptLong, MdDeleteForever, MdEditDocument} from "react-icons/md";
import { BiTask, BiTaskX  } from "react-icons/bi"; 
import { FaTasks } from "react-icons/fa";
import NavBar from './NavBar';
import SectionGauche from './SectionGauche';
import ModalConfirmation from './ModalConfirmation';

const Aujourdhui = ({ taches, ajouterNouvelleTache, supprimerTache, modifierTache,  toggleEtatTache }) => {
    const [showModal, setShowModal] = useState(false);
    const [expandedTask, setExpandedTask] = useState(null);
    const [showModifier, setShowModifier] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);
    const [showConfirmationModal, setShowConfirmationModal] = useState(false);
    const [taskToDelete, setTaskToDelete] = useState(null);

    const tachesAujourdhui = taches.filter(tache => {
        const dateEcheance = new Date(tache.dateEcheance);
        const aujourdhui = new Date();
        return dateEcheance.toDateString() === aujourdhui.toDateString();
    });

    const openModal = () => {
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
    };

    const toggleExpandedTask = (index) => {
        setExpandedTask(index === expandedTask ? null : index);
    };

    const openModifier = (tache) => {
        setSelectedTask(tache);
        setShowModifier(true);
    };

    const closeModifier = () => {
        setShowModifier(false);
    };

    const openConfirmationModal = (tache) => {
        setTaskToDelete(tache);
        setShowConfirmationModal(true);
    };

    const closeConfirmationModal = () => {
        setShowConfirmationModal(false);
    };

    const handleConfirmDelete = () => {
        if (taskToDelete) {
            supprimerTache(taches.indexOf(taskToDelete));
            setShowConfirmationModal(false);
        }
    };

    return (
        <div>
            <NavBar/>
            <div className='flex justify-center'>
                <div className='top-0 bg-divleft hidden lg:flex section-gauche min-h-screen w-[20%]'>
                    <SectionGauche/>
                </div>
                    
                <div className='p-8 lg:w-[80%] w-full'>
                    <div className="flex justify-between items-center py-4 mx-auto px-4">
                        <p className='inline-flex'>
                            <Link to="/" className="flex items-center">
                                <BsArrowLeft size={20} />
                            </Link>
                            <span className="ml-4"><strong className='text-xl'>Mes tâches /</strong><span className='text-sm'>Aujourd'hui</span></span>
                        </p>

                        <p className='inline-flex right-0 items-center'>
                            <span className="mr-2 text-sm md:flex hidden" >Ajouter tâche</span>
                            <button className="bg-orange-200 p-1 items-center rounded-full">
                                <BsPencilFill size={20} className='text-orange-400' onClick={openModal}/>
                            </button>
                        </p>
                    </div>
                    <div className="container mx-auto mt-8">
                        <ul>
                            {tachesAujourdhui.map((tache, index) => (
                                <li key={index} className="bg-white shadow-lg px-6 py-4 mb-6">
                                    <div className='md:grid md:grid-cols-3 lg:grid-cols-4 flex justify-between'>
                                        <span className='inline-flex items-center gap-x-2'>
                                            <MdReceiptLong size={20} className=' text-navbouton' />
                                            {tache.titre} 
                                        </span>

                                        <p className='md:flex hidden items-center text-left'>Etat : 
                                            {tache.etat === 'A faire' && <span className="text-red-500 gap-x-2 inline-flex items-center ml-2">A faire <BiTaskX size={20}/></span>}
                                            {tache.etat === 'En cours' && <span className="text-yellow-500 gap-x-2 inline-flex items-center ml-2">En cours <FaTasks size={20}/></span>}
                                            {tache.etat === 'Terminé' && <span className="text-green-500 gap-x-2 inline-flex items-center ml-2 ">Terminé <BiTask size={20}/></span>}
                                        </p>
                                        
                                        <span className='hidden lg:flex lg:justify-end'>
                                            {tache.etat !== 'Terminé' && (
                                                <button onClick={() => toggleEtatTache(index)} className='inline-flex items-center px-2 py-1 bg-navbouton rounded-lg text-white'>
                                                    Changer état
                                                </button>
                                            )}
                                        </span>

                                        <button onClick={() => toggleExpandedTask(index)} className='flex items-center justify-end'>
                                            Voir plus 
                                            <BsArrowDown size={20} className="text-navbouton transform transition-transform duration-300 ease-in-out" style={{ transform: expandedTask === index ? 'rotate(180deg)' : 'rotate(0deg)' }} />
                                        </button>
                                    </div>
                                    {expandedTask === index && (
                                        <div className='py-4'>
                                            <p className='px-4 '><span className='font-bold'>Description:</span> {tache.description}</p>
                                            <div className='flex flex-col lg:flex-row justify-between px-4'>
                                                <div>
                                                    <ul className='inline-flex py-4 items-center gap-x-4'>
                                                        <li><BiTask size={40} className='text-navbouton'/></li>
                                                        <li className='font-semibold'>
                                                            <p className='font-bold text-navbouton'>Date d'échéance</p> 
                                                            {tache.dateEcheance}
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div>
                                                    <ul className='inline-flex py-4 items-center gap-x-4'>
                                                        <li><BsPatchExclamationFill size={40} className='text-navbouton'/></li>
                                                        <li className='font-semibold'>
                                                            <p className='font-bold text-navbouton'>Priorité</p> 
                                                            {tache.priorite}
                                                        </li>
                                                    </ul>
                                                </div>

                                                <div>
                                                    <ul className='inline-flex py-4 items-center gap-x-4'>
                                                        <li><BiTask size={40} className='text-navbouton'/></li>
                                                        <li className='font-semibold'>
                                                            <p className='font-bold text-navbouton'>Etat actuel</p> 
                                                            {tache.etat}
                                                        </li>
                                                    </ul>
                                                </div>

                                                <div className='flex text-justify items-center flex-row justify-between'>
                                                    <ul className='py-4  flex flex-col'>
                                                        <li>
                                                            <button onClick={() => openConfirmationModal(tache)} className='inline-flex items-center'>
                                                                <MdDeleteForever size={20} className='text-orange-400 mr-1'/> Supprimer
                                                            </button>
                                                        </li>
                                                        <li className='inline-flex items-center'>
                                                            <button onClick={() => openModifier(tache)} className='inline-flex items-center'> 
                                                                <MdEditDocument size={20} className='text-orange-400 mr-1'/> Modifier
                                                            </button>
                                                        </li>
                                                    </ul>
                                                    <span className='lg:hidden flex'>
                                                        {tache.etat !== 'Terminé' && (
                                                            <button onClick={() => toggleEtatTache(index)} className='inline-flex items-center px-2 py-1 bg-navbouton rounded-lg text-white'>
                                                                Changer état
                                                            </button>
                                                        )}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                    {showModifier && (
                        <ModifierTache
                            tache={selectedTask}
                            modifierTache={(modifiedTask) => {
                                modifierTache(taches.indexOf(selectedTask), modifiedTask);
                                setShowModifier(false); 
                            }}
                            closeModal={closeModifier}
                        />
                    )}
                    {showModal && <Modal closeModal={closeModal} tache={selectedTask} ajouterTache={ajouterNouvelleTache} />}
                    {showConfirmationModal && (
                        <ModalConfirmation
                            message="Êtes-vous sûr de vouloir supprimer cette tâche ?"
                            onConfirm={handleConfirmDelete}
                            onCancel={closeConfirmationModal}
                        />
                    )}
                </div>
            </div>
        </div>
    );
};

export default Aujourdhui;
