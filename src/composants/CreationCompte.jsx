import React from 'react'
import { Link } from 'react-router-dom'

const CreationCompte = () => {
  return (
    <div className='flex justify-center items-center h-screen '>
      <div className='md:flex gap-8 shadow-lg rounded-3xl hidden '>
        <div className='container '>
          <div className='connexion flex flex-col justify-center bg-couleurtitre text-white p-8 w-full h-full rounded-l-3xl items-center text-center space-y-10'>
            <div>
              <h2 className='text-3xl font-bold'>Heureux de vous revoir !</h2>
              <h6 className='mt-8 text-sm'>Si vous disposez d'un compte, connectez-vous ici</h6>
            </div>

            <a href="#" className='px-4 py-2 bg-transparent border border-white hover:bg-white hover:text-couleurtitre text-white rounded-lg mt-2 inline-block'>Se connecter</a>
          </div>
        </div>

        <div className='container'>
          <div className='inscription  bg-white p-8 w-full h-full rounded-e-3xl items-center text-center space-y-10 flex flex-col justify-center'>
            <h2 className='text-3xl font-bold text-couleurtitre'>Créer un compte</h2>
            <p className='text-sm'>j'ai déjà un compte</p>

            <div className='flex flex-col gap-y-4 mt-4'>
              <input type="text" className='bg-grosbouton rounded-lg px-4 py-2' placeholder='Nom de user'/>
              <input type="text" className='bg-grosbouton rounded-lg px-4 py-2' placeholder='E-mail' />
              <input type="text" className='bg-grosbouton rounded-lg px-4 py-2' placeholder='Mot de passe'/>
            </div>

            <Link to="/" className='rounded-lg border border-couleurtitre px-4 py-2 bg-transparent hover:bg-couleurtitre hover:text-white mt-4 inline-block'>Créer le compte</Link>
          </div>
        </div>
      </div>
      <div className='container md:hidden w-80  h-auto'>
      <div className='inscription  bg-white p-8 w-full h-full shadow-lg rounded-3xl items-center text-center space-y-10 flex flex-col justify-center'>
            <h2 className='text-3xl font-bold text-couleurtitre'>Créer un compte</h2>
            <p className='text-sm'>j'ai déjà un compte</p>

            <div className='flex flex-col gap-y-4 mt-4'>
              <input type="text" className='bg-grosbouton rounded-lg px-4 py-2' placeholder='Nom de user'/>
              <input type="text" className='bg-grosbouton rounded-lg px-4 py-2' placeholder='E-mail' />
              <input type="text" className='bg-grosbouton rounded-lg px-4 py-2' placeholder='Mot de passe'/>
            </div>

            <Link to="/" className='rounded-lg border border-couleurtitre px-4 py-2 bg-transparent hover:bg-couleurtitre hover:text-white mt-4 inline-block'>Créer le compte</Link>
          </div>
        </div>
    </div>
  )
}

export default CreationCompte
