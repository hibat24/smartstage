import { useEffect, useState } from 'react';
import Header from './components/Header';
import StageCard from './components/StageCard';
import { getStages, getStageById } from './services/stageService';
export default function App() {
    const [stages, setStages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [erreur, setErreur] = useState('');
    const [recherche, setRecherche] = useState('');
    const [ville, setVille] = useState('');
    const [stageSelectionne, setStageSelectionne] = useState(null);
  useEffect(() => {
      async function chargerStages() {
          try {
              setStages(await getStages());
          } catch {
              setErreur('Impossible de charger les offres.');
          } finally {
              setLoading(false);
          }
      }
      chargerStages();
      console.log(recherche)
  }, [recherche]);
  async function voirDetails(id) {
      const stage = await getStageById(id);
      setStageSelectionne(stage);
  }
  function Reinitialiser(){
    setRecherche('');
    setVille('');
  }
  const stagesFiltres = stages.filter((stage) => {
      const texte = recherche.toLowerCase();
      const correspondRecherche = stage.titre.toLowerCase().includes(texte);
      const correspondVille = ville === '' || stage.ville === ville;
      return correspondRecherche && correspondVille;
  });
  return (
      <div className="min-h-screen bg-slate-50">
          <Header />
          <main className="mx-auto max-w-6xl px-4 py-8">
              <h2 className="mb-5 text-2xl font-bold text-slate-900">
                Offres de stage
              </h2>
              <div className="mb-6 grid gap-3 sm:grid-cols-2">
                <input value={recherche}
                     onChange={(e) => setRecherche(e.target.value)}
                     placeholder="Rechercher par titre"
                     className="rounded-lg border border-slate-300
                                  bg-white px-4 py-2" />
                <select value={ville} onChange={(e) => setVille(e.target.value)}
                     className="rounded-lg border border-slate-300
                                  bg-white px-4 py-2">
                     <option value="">Toutes les villes</option>
                     <option value="Casablanca">Casablanca</option>
                     <option value="Rabat">Rabat</option>
                     <option value="Béni Mellal">Béni Mellal</option>
                </select>
                <button className='mb-6 rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-red-700' onClick={Reinitialiser}>reset</button>
              </div>
              {loading && <p>Chargement des offres...</p>}
              {erreur && <p className="text-red-700">{erreur}</p>}
              {!loading && !erreur && (
                <>
                     <p className="mb-4 text-sm text-slate-600">
                       {stagesFiltres.length} offre(s) trouvée(s)
                     </p>
                     {stagesFiltres.length === 0 && <p>Aucune offre trouvée.</p>}
                     <section className="grid gap-4 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3">
                       {stagesFiltres.map((stage) => (
                         <StageCard key={stage.id} stage={stage}
                             onVoirDetails={voirDetails} />
                       ))}
                     </section>
                </>
              )}
              {stageSelectionne && (
                <aside className="mt-8 rounded-xl border border-blue-200
                                      bg-blue-50 p-5">
                  <h3 className="text-xl font-bold">{stageSelectionne.titre}</h3>
                  <p className="mt-2">{stageSelectionne.description}</p>
                  <button onClick={() => setStageSelectionne(null)}
                     className="mt-4 rounded-lg bg-slate-800 px-4 py-2 text-white">
                     Fermer
                  </button>
               </aside>
             )}
           </main>
         </div>
    );
}