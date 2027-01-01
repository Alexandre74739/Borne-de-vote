function Candidat({ name, img, onVote, desactive }) {
  return (
    <div className="group flex flex-col items-center rounded-2xl border border-gray-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-100">
      <img
        className="size-36 rounded-full object-cover ring-4 ring-indigo-50 transition duration-300 group-hover:ring-indigo-200"
        src={img}
        alt={name}
      />
      <h2 className="mt-6 text-2xl font-semibold text-gray-900">{name}</h2>
      <button
        onClick={onVote}
        disabled={desactive}
        className="mt-6 w-full cursor-pointer rounded-xl bg-indigo-600 px-4 py-3 text-lg font-semibold text-white transition hover:bg-indigo-700 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-600 disabled:active:scale-100"
      >
        Je vote !
      </button>
    </div>
  );
}

export default Candidat;
