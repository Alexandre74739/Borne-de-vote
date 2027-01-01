function Candidat({ name, img }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-lg border border-gray-200 bg-white p-6 shadow-md shadow-indigo-100 hover:shadow-lg hover:shadow-indigo-200 hover:cursor-pointer transition-shadow duration-300">
      <h1 className="text-2xl font-bold text-gray-900">{name}</h1>
      <img className="rounded-full" src={img} alt={name} />
      <button className="rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 hover:cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
        Je vote !
      </button>
    </div>
  );
}

export default Candidat;
