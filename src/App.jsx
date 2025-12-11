import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './composants/Home';
import Aujourdhui from './composants/Aujourdhui';
import ListeTache from './composants/ListeTache';
import EnAttente from './composants/EnAttente';
import EnCours from './composants/EnCours';
import Connexion from './composants/Connexion';
import Inscription from './composants/Inscription';
import Pomodoro from './composants/Pomodoro';
import CreationCompte from './composants/CreationCompte';

function App() {
   // Initialiser les tâches avec le localStorage ou un tableau vide
   const [taches, setTaches] = useState(() => {
    const savedTaches = localStorage.getItem('taches');
    return savedTaches ? JSON.parse(savedTaches) : [];
  });

  // Sauvegarder les données dans le localStorage lors de la modification des tâches
  useEffect(() => {
    localStorage.setItem('taches', JSON.stringify(taches));
  }, [taches]);

  

  const ajouterNouvelleTache = (nouvelleTache) => {
    nouvelleTache.etat = 'A faire';
    setTaches([...taches, nouvelleTache]);
  };


  const supprimerTache = (index) => {
    const updatedTasks = [...taches];
    updatedTasks.splice(index, 1);
    setTaches(updatedTasks);
  };

  const modifierTache = (index, modifiedTask) => {
    const updatedTasks = [...taches];
    updatedTasks[index] = modifiedTask;
    setTaches(updatedTasks);
  };

  const marquerTacheEnCours = (index) => {
    const updatedTasks = [...taches];
    updatedTasks[index].etat = 'En cours';
    setTaches(updatedTasks);
  };

  const marquerTacheTerminee = (index) => {
    const updatedTasks = [...taches];
    updatedTasks[index].etat = 'Terminé';
    setTaches(updatedTasks);
  };

  // Fonction pour changer l'état de la tâche entre "En cours" et "Terminé"
  const toggleEtatTache = (index) => {
    const nouvelleTaches = [...taches];
    const tache = nouvelleTaches[index];
  
    if (tache.etat === 'A faire') {
      marquerTacheEnCours(index);
      tache.etat = 'En cours';
    } else if (tache.etat === 'En cours') {
      marquerTacheTerminee(index);
      tache.etat = 'Terminé';
    }
  
    modifierTache(index, tache);
  };
  

  return (
    <Router>
      <div>
        <div>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/aujourdhui" element={<Aujourdhui taches={taches}
             ajouterNouvelleTache={ajouterNouvelleTache} setTaches={setTaches} supprimerTache={supprimerTache} modifierTache={modifierTache}  toggleEtatTache={toggleEtatTache}/>} />
            <Route path="/listetache" element={<ListeTache taches={taches} ajouterNouvelleTache={ajouterNouvelleTache} setTaches={setTaches} supprimerTache={supprimerTache} modifierTache={modifierTache}  toggleEtatTache={toggleEtatTache}/>} />
            <Route path="/en-cours" element={<EnCours taches={taches} ajouterNouvelleTache={ajouterNouvelleTache} setTaches={setTaches} supprimerTache={supprimerTache} modifierTache={modifierTache}  toggleEtatTache={toggleEtatTache}/>} />
            <Route path="/en-attente" element={<EnAttente taches={taches} ajouterNouvelleTache={ajouterNouvelleTache} setTaches={setTaches} supprimerTache={supprimerTache} modifierTache={modifierTache}  toggleEtatTache={toggleEtatTache} />} />
            <Route path='/connexion' element={<Connexion/>}/>
            <Route path='/inscription' element={<Inscription/>}/>
            <Route path='/creation-compte' element={<CreationCompte/>}/>
            <Route path='pomodoro' element={<Pomodoro taches={taches} ajouterNouvelleTache={ajouterNouvelleTache} setTaches={setTaches} toggleEtatTache={toggleEtatTache} />} />
          </Routes> 
        </div>
      </div>
    </Router>
  );
}

export default App;
