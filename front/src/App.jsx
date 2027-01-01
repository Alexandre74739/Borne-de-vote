import Candidat from "./Candidat.jsx";

function App() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-linear-to-br from-white to-indigo-100 p-6">
      <section className="w-full max-w-5xl rounded-3xl border border-gray-100 bg-white p-6 sm:p-12 text-center shadow-xl shadow-indigo-200">
        <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl text-gray-900">
          Pour quel candidat souhaitez-vous voter ?
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Veuillez sélectionner un candidat pour voter.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          <Candidat name="Thomas" img="/candidats/thomas.jpg" />
          <Candidat name="Alexandre" img="/candidats/alexandre.jpg" />
          <Candidat name="Marie" img="/candidats/marie.jpg" />
        </div>
      </section>
    </main>
  );
}

export default App;
