import React, { useState, useEffect } from 'react';
import { BsGridFill } from 'react-icons/bs';
import { MdOutlineMoreTime } from 'react-icons/md';
import { Link, useLocation } from 'react-router-dom';

const SectionGauche = () => {
  const [selectedLink, setSelectedLink] = useState('');
  const location = useLocation();

  const isLinkSelected = (link) => {
    return selectedLink === link;
  };

  const handleLinkClick = (link) => {
    setSelectedLink(link);
  };

  useEffect(() => {
    const currentPath = location.pathname;
    if (currentPath === '/') {
      setSelectedLink('taches');
    } else if (currentPath === '/pomodoro') {
      setSelectedLink('pomodoro');
    } else {
      setSelectedLink('taches');
    }
  }, [location]);

  return (
    <div className='p-8'>
      <ul className='space-y-6 font-semibold w-full text-sm'>
        <li className={`flex mb-4 ${isLinkSelected('taches') ? 'bg-navcolor rounded-lg' : ''}`}>
          <Link to="/" className='flex items-center w-full px-6 py-2' onClick={() => handleLinkClick('taches')}>
            <BsGridFill size={30} className='text-navbouton'/>
            <p className='pl-4'>La liste de mes tâches</p>
          </Link>
        </li>
        <li className={`flex ${isLinkSelected('pomodoro') ? 'bg-navcolor rounded-lg' : ''}`}>
          <Link to="/pomodoro" className='flex items-center w-full px-6 py-2' onClick={() => handleLinkClick('pomodoro')}>
            <MdOutlineMoreTime size={30} className='text-navbouton'/>
            <p className='pl-4'>Pomodoro</p>
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default SectionGauche;
