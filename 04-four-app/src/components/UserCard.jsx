function UserCard({ name, role, image }) {
  return (
    <div className="w-72 rounded-xl bg-white shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 mt-10">
      <img src={image} alt={name} className="h-82 w-full object-cover" />

      <div className="p-5">
        <h2 className="text-2xl font-bold text-gray-800">{name}</h2>

        <p className="mt-2 text-gray-600">{role}</p>

        <button className="mt-4 w-full rounded-lg bg-blue-600 py-2 text-white hover:bg-blue-700">
          View Profile
        </button>
      </div>
    </div>
  );
}

export default UserCard;
