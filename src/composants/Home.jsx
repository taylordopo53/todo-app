import React from 'react';
import { Link } from 'react-router-dom';
import { BsCalendar2CheckFill } from "react-icons/bs";
import SectionGauche from './SectionGauche';
import NavBar from './NavBar';


const Home = () => {
  return (
    <div>
        <NavBar/>
        <div className='flex justify-center'>
            {/* section gauche */}
            <div className='top-0 bg-divleft hidden lg:flex section-gauche min-h-screen w-[25%]'>
                <SectionGauche/>
            </div>

            <div className='lg:w-[75%] w-full'>
            <div className='p-8 flex flex-col md:flex-row md:gap-x-8 gap-y-8 justify-center'>
                <Link to="aujourdhui" className='w-full text-center bg-bouton1 font-bold text-gray-50 rounded-xl hover:bg-orange-500   py-6 px-8 items-center justify-center'>
                    <p className='flex justify-center items-center'><BsCalendar2CheckFill /></p>
                    <p>Aujourd'hui</p>
                </Link>
                <Link to="/listetache" className='w-full text-center bg-bouton2 font-bold text-gray-50 rounded-xl hover:bg-orange-500   py-6 px-8 items-center justify-center'>
                    <p className='flex justify-center items-center'><BsCalendar2CheckFill /></p>
                    <p>Toutes mes tâches</p>
                </Link>
                <Link to="/en-attente" className='w-full text-center bg-bouton3 font-bold text-gray-50 rounded-xl hover:bg-orange-500   py-6 px-8 items-center justify-center'>
                    <p className='flex justify-center items-center'><BsCalendar2CheckFill /></p>
                    <p>En attentes</p>
                </Link>
            </div>

            <div className='flex justify-center px-8 relative'>
                <Link to="/en-cours" className='w-full text-center bg-grosbouton font-bold text-gray-50 rounded-xl  lg:py-8 lg:px-32 lg:text-left relative'>
                    {/* Ajout des cercles */}
                    <div className="absolute -top-6 -left-5 h-40 w-40 bg-transparent border border-white rounded-full"></div>
                    <div className="absolute -top-4 -left-3.5 h-28 w-28 bg-transparent border border-white rounded-full"></div>
                    <div className="absolute -bottom-6 -right-5 h-40 w-40 bg-transparent border border-white rounded-full"></div>
                    <div className="absolute -bottom-4 -right-3.5 h-28 w-28 bg-transparent border border-white rounded-full"></div>
                    <p className='text-black text-xl font-bold '>Vérifier vos tâches actuelles ici</p>
                    <p className='text-sm text-black md:text-md mt-2'>Pour rester organisé, assurez-vous de vérifier vos tâches actuelles ici, sur notre tableau de bord de gestion de projet</p>
                    <p className='py-4'><a href="" className='bg-navbouton text-white text-sm rounded-md hover:bg-orange-500  py-2 px-4'>voir plus</a></p>
                </Link>
            </div>
            </div>
               
        </div>

    </div>
  )
}

export default Home;
