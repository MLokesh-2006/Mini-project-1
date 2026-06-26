import { useParams } from "react-router-dom";

const studentData = [
  { id: 1, name: "Kartheek", course: "BSC" },
  { id: 2, name: "Surendra", course: "BCA" },
  { id: 3, name: "Surya", course: "BBA" }
];

export default function StudentDetail() {
  const { id } = useParams();

  const student = studentData.find(
    (s) => s.id === Number(id)
  );

  if (!student) {
    return <h2>Student Not Found</h2>;
  }

  return (
    <div className="container">
      <h2>Student Details</h2>

      <p>ID: {student.id}</p>
      <p>Name: {student.name}</p>
      <p>Course: {student.course}</p>
    </div>
  );
}