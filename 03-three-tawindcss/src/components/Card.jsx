import sec from "../assets/sec.jpg";

function Card() {
  const students = [
    {
      id: "STU-1001",
      name: "Amit Kumar",
      course: "Python Full Stack",
      batch: "PFS-101",
      phone: "9876543210",
    },
    {
      id: "STU-1002",
      name: "Rahul Sharma",
      course: "Java Full Stack",
      batch: "JFS-102",
      phone: "9876501234",
    },
    {
      id: "STU-1003",
      name: "Priya Singh",
      course: "MERN Stack",
      batch: "MERN-103",
      phone: "9876512345",
    },
    {
      id: "STU-1004",
      name: "Neha Verma",
      course: "React JS",
      batch: "RJ-104",
      phone: "9876523456",
    },
    {
      id: "STU-1005",
      name: "Neha Verma",
      course: "React JS",
      batch: "RJ-104",
      phone: "9876523456",
    },
    {
      id: "STU-1006",
      name: "Neha Verma",
      course: "React JS",
      batch: "RJ-104",
      phone: "9876523456",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-200 p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {students.map((student) => (
          <div
            key={student.id}
            className="bg-white rounded-xl shadow-lg p-5 hover:shadow-2xl transition duration-300"
          >
            <div className="flex flex-col items-center">
              <img
                src={sec}
                alt={student.name}
                className="w-24 h-24 rounded-full object-cover border-4 border-blue-500"
              />

              <h3 className="mt-3 text-lg font-bold text-gray-800">
                {student.name}
              </h3>

              <p className="text-sm text-gray-500">{student.course}</p>
            </div>

            <div className="mt-5 space-y-2 text-sm">
              <div className="flex justify-between border-b pb-1">
                <span className="font-semibold">ID</span>
                <span>{student.id}</span>
              </div>

              <div className="flex justify-between border-b pb-1">
                <span className="font-semibold">Course</span>
                <span>{student.course}</span>
              </div>

              <div className="flex justify-between border-b pb-1">
                <span className="font-semibold">Batch</span>
                <span>{student.batch}</span>
              </div>

              <div className="flex justify-between">
                <span className="font-semibold">Phone</span>
                <span>{student.phone}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Card;
