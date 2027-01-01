import { useState } from "react";
import Candidat from "./Candidat.jsx";
import Resultats from "./Resultats.jsx";
import { ecouterBorne, envoyerVote, ouvrirBorne } from "./borne.js";

const CANDIDATS = [
  { id: 1, name: "Thomas", img: "/candidats/thomas.jpg" },
  { id: 2, name: "Alexandre", img: "/candidats/alexandre.jpg" },
  { id: 3, name: "Marie", img: "/candidats/marie.jpg" },
];

function App() {
  const [candidatChoisi, setCandidatChoisi] = useState(null);
  const [connectee, setConnectee] = useState(false);
  const [votes, setVotes] = useState({ 1: 0, 2: 0, 3: 0 });

  function afficherVote(id) {
    setVotes((anciens) => ({ ...anciens, [id]: anciens[id] + 1 }));
    setCandidatChoisi(CANDIDATS.find((candidat) => candidat.id === id));
    setTimeout(() => setCandidatChoisi(null), 5000);
  }

  function voter(id) {
    if (connectee) {
      envoyerVote(id);
    } else {
      afficherVote(id);
    }
  }

  async function connecter() {
    await ouvrirBorne();
    setConnectee(true);
    ecouterBorne(afficherVote);
  }

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-white to-indigo-100 p-6">
      <section className="w-full max-w-4xl rounded-3xl border border-gray-100 bg-white p-6 sm:p-12 text-center shadow-xl shadow-indigo-200">
        <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl text-gray-900">
          Pour quel candidat souhaitez-vous voter ?
        </h1>

        <div
          role="status"
          className="mt-4 flex min-h-16 items-center justify-center text-lg"
        >
          {candidatChoisi ? (
            <p className="rounded-xl bg-green-100 px-6 py-3 font-semibold text-green-800">
              Vous avez voté pour le candidat {candidatChoisi.name}
            </p>
          ) : (
            <p className="text-gray-600">
              Veuillez sélectionner un candidat pour voter.
            </p>
          )}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CANDIDATS.map((candidat) => (
            <Candidat
              key={candidat.id}
              name={candidat.name}
              img={candidat.img}
              onVote={() => voter(candidat.id)}
              desactive={candidatChoisi !== null}
            />
          ))}
        </div>

        <button
          onClick={connecter}
          disabled={connectee}
          className="mt-8 cursor-pointer rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-50 disabled:cursor-default disabled:border-transparent disabled:hover:bg-transparent"
        >
          {connectee ? "Borne connectée" : "Connecter la borne"}
        </button>
      </section>

      <Resultats candidats={CANDIDATS} votes={votes} />
    </main>
  );
}

export default App;
