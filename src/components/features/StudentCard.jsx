const StudentCard = ({ name, roll, batch, favoriteLanguage, theme }) => {
  const isDark = theme === "dark";

  return (
    <>
      <div className="flex justify-center items-center p-4">
        <div
          className={`w-64 p-5 rounded-xl shadow-md transition-all ${isDark ? "bg-gray-800 text-white" : "bg-gray-100 text-gray-900"}
      `}
        >
          <h3 className="text-lg font-semibold mb-2">{name}</h3>
          <p>Roll No: {roll}</p>
          <p>Batch: {batch}</p>
          <p>Favorite Language: {favoriteLanguage}</p>
        </div>
      </div>
    </>
  );
};

export default StudentCard;
