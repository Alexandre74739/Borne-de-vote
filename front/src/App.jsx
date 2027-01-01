function App() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-linear-to-br from-white to-indigo-100 p-6">
      <section className="w-full max-w-3xl rounded-3xl border border-gray-100 bg-white p-16 text-center shadow-xl shadow-indigo-200">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">
          Pour quel candidat souhaitez-vous voter ?
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Veuillez sélectionner un candidat pour voter.
        </p>
      </section>
    </main>
  );
}

export default App;
