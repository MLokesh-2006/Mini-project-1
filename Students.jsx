import { Link } from "react-router-dom";

const studentData = [
  { id: 1, name: "Kartheek", course: "BSC" },
  { id: 2, name: "Surendra", course: "BCA" },
  { id: 3, name: "Surya", course: "BBA" }
];

export default function Students() {
  return (
    <div className="container">
      <h2>Student List</h2>

      {studentData.map((s) => (
        <div key={s.id}>
          <Link to={`/students/${s.id}`}>
            {s.name} - {s.course}
          </Link>
        </div>
      ))}
    </div>
  );
}