function Resultats({ candidats, votes }) {
  return (
    <div className="mt-6 w-40 rounded-2xl border border-gray-200 bg-white p-8 shadow-lg shadow-indigo-100 xl:absolute xl:top-8 xl:left-0 xl:mt-0 xl:rounded-l-none xl:border-l-0">
      <h2 className="font-bold text-gray-900">Résultats</h2>
      <ul className="mt-3 space-y-2 text-gray-700">
        {candidats.map((candidat) => (
          <li key={candidat.id} className="flex justify-between">
            <span>{candidat.name}</span>
            <span className="font-bold text-indigo-600">
              {votes[candidat.id]}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Resultats;
