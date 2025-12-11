import React from 'react'
import { Link } from 'react-router-dom'

const Connexion = () => {
  return (
    <div className='flex justify-center items-center h-screen '>
      <div className='hidden md:flex gap-8 shadow-lg rounded-3xl '>
        <div className='container rounded-s-2xl'>
          <div className='connexion flex flex-col justify-center bg-white p-8 w-full h-full rounded-s-3xl items-center text-center space-y-10'>
            <div>
              <h2 className='text-3xl text-couleurtitre font-bold'>Connectez-vous</h2>
              <h6 className='mt-8 text-sm'>Je n'ai pas de compte</h6>
            </div>

            <div className='flex flex-col gap-y-4 mt-4'>
              <input type="text" className='bg-grosbouton rounded-lg px-4 py-2' placeholder='E-mail' />
              <input type="text" className='bg-grosbouton rounded-lg px-4 py-2' placeholder='Mot de passe'/>
            </div>

            <p className="mt-2 text-sm">Mot de passe oublié</p>
            <a href="#" className='px-4 py-2 bg-transparent border border-couleurtitre hover:bg-couleurtitre hover:text-white text-couleurtitre rounded-lg mt-2 inline-block'>Connecter</a>
          </div>
        </div>

        <div className='container'>
          <div className='inscription bg-couleurtitre text-white p-8 w-full h-full rounded-e-3xl items-center text-center space-y-10 flex flex-col justify-center'>
            <h2 className='text-3xl font-bold'>Bienvenue !</h2>
            <p>Créer votre compte et gérer vos tâches efficacement.</p>
            <Link to="/creation-compte" className='rounded-lg border border-white px-4 py-2 bg-transparent hover:bg-white hover:text-couleurtitre mt-4 inline-block'>Créer un compte</Link>
          </div>
        </div>
      </div>

      <div className='container md:hidden w-80 '>
          <div className='connexion flex flex-col justify-center bg-white p-8 w-full h-full shadow-lg rounded-3xl items-center text-center space-y-10'>
            <div>
              <h2 className='text-3xl text-couleurtitre font-bold'>Connectez-vous</h2>
              <h6 className='mt-8 text-sm'>Je n'ai pas de compte</h6>
            </div>

            <div className='flex flex-col gap-y-4 mt-4'>
              <input type="text" className='bg-grosbouton rounded-lg px-4 py-2' placeholder='E-mail' />
              <input type="text" className='bg-grosbouton rounded-lg px-4 py-2' placeholder='Mot de passe'/>
            </div>

            <p className="mt-2 text-sm">Mot de passe oublié</p>
            <Link to="/" className='px-4 py-2 bg-transparent border border-couleurtitre hover:bg-couleurtitre hover:text-white text-couleurtitre rounded-lg mt-2 inline-block'>Connecter</Link>
          </div>
        </div>
    </div>
  )
}

export default Connexion