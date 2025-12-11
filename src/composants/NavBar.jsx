import React, { useState } from 'react';
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";
import icon from './assets/icon.png';
import { Link } from 'react-router-dom';

const NavBar = () => {
    const [nav, setNav] = useState(true);

    const handleNav = () => {
        setNav(!nav);
    };

    return (
        <div>
            <div className='flex justify-between items-center py-4 mx-auto px-4 text-white bg-navcolor relative top-0 w-full '>
            

            <a href="/" className='flex'>
                <img src={icon} alt="" />
                <h1 className='text-4xl font-bold text-navbouton pl-6'>Todo</h1>
            </a>

            <div className='hidden lg:flex uppercase space-x-4'>
                <Link to="/inscription" className='bg-navbouton font-semibold text-white rounded-md hover:bg-orange-500 hover:text-mycolor py-2 px-4'>S'inscrire</Link>
                <Link to="/connexion" className='bg-navbouton font-semibold text-white rounded-md hover:bg-orange-500 hover:text-mycolor py-2 px-4'>Connexion</Link>
     
            </div>

            <div onClick={handleNav} className='block lg:hidden cursor-pointer hover:text-orange-500'>
                {!nav ? <AiOutlineClose size={40}/> : <AiOutlineMenu size={40} />}
            </div>
           
        </div>
        <div className={`flex flex-col justify-center space-y-4 items-center shadow-xl bg-navcolor  uppercase p-4 border-t-2 border-t-white ${nav ? 'hidden' : ''}`}>
                <Link to="/inscription" className='bg-navbouton font-semibold text-white rounded-md hover:bg-orange-500 hover:text-mycolor py-2 px-4'>S'inscrire</Link>
                <hr className='border border-white w-28'/>
                <Link to="/connexion" className='bg-navbouton font-semibold text-white rounded-md hover:bg-orange-500 hover:text-mycolor py-2 px-4'>Connexion</Link>
                <hr className='border border-white w-28'/>
                <Link to="/pomodoro" className='bg-navbouton font-semibold text-white rounded-md hover:bg-orange-500 hover:text-mycolor py-2 px-4'>Pomodoro</Link>
            </div>
        </div>
    );
};

export default NavBar;
