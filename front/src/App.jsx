import Candidat from "./Candidat.jsx";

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

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Candidat
            name="Thomas"
            img="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?ixlib=rb-4.0.3&ixid=M3w5MTMyMXwwfDF8c2VhcmNofDJ8fG1hbGV8ZW58MHx8fHwxNjg4NzYyNzQyfDA&auto=format&fit=crop&w=800&q=60"
          />
          <Candidat
            name="Alexandre"
            img="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?ixlib=rb-4.0.3&ixid=M3w5MTMyMXwwfDF8c2VhcmNofDJ8fG1hbGV8ZW58MHx8fHwxNjg4NzYyNzQyfDA&auto=format&fit=crop&w=800&q=60"
          />
          <Candidat
            name="Marie"
            img="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?ixlib=rb-4.0.3&ixid=M3w5MTMyMXwwfDF8c2VhcmNofDJ8fG1hbGV8ZW58MHx8fHwxNjg4NzYyNzQyfDA&auto=format&fit=crop&w=800&q=60"
          />
        </div>
      </section>
    </main>
  );
}

export default App;
