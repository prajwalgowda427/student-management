import { useCallback, useEffect, useState } from "react";
import { FaEdit, FaEye, FaTrashAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import Search from "../common/Search";
import { deleteStudent, fetchStudents, getErrorMessage } from "../../api/studentApi";

const StudentsView = () => {
	const [students, setStudents] = useState([]);
	const [search, setSearch] = useState("");
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [deletingId, setDeletingId] = useState(null);

	const loadStudents = useCallback(async () => {
		setLoading(true);
		setError("");
		try {
			const data = await fetchStudents();
			setStudents(data);
		} catch (err) {
			setError(getErrorMessage(err));
		} finally {
			setLoading(false);
		}
	}, []);

	useEffect(() => {
		loadStudents();
	}, [loadStudents]);

	const handleDelete = async (id) => {
		if (!window.confirm("Delete this student?")) {
			return;
		}
		setDeletingId(id);
		setError("");
		try {
			await deleteStudent(id);
			await loadStudents();
		} catch (err) {
			setError(getErrorMessage(err));
		} finally {
			setDeletingId(null);
		}
	};

	const term = search.trim().toLowerCase();
	const filteredStudents = students.filter((student) => {
		if (!term) {
			return true;
		}
		return [student.firstName, student.lastName, student.email, student.department]
			.filter(Boolean)
			.some((value) => String(value).toLowerCase().includes(term));
	});

	return (
		<section className="p-4 max-w-6xl mx-auto">
			<Search search={search} setSearch={setSearch} />
			{error && (
				<div role="alert" className="mb-4 rounded-lg bg-red-100 px-4 py-3 text-red-700">
					{error}
				</div>
			)}
			<div className="overflow-x-auto shadow-md rounded-lg">
				<table className="min-w-full table-auto border-collapse bg-white">
					<thead className="bg-gray-100">
						<tr className="text-center text-sm font-semibold text-gray-600">
							<th className="px-4 py-2">ID</th>
							<th className="px-4 py-2">First Name</th>
							<th className="px-4 py-2">Last Name</th>
							<th className="px-4 py-2">Email</th>
							<th className="px-4 py-2">Department</th>
							<th className="px-4 py-2" colSpan="3">
								Actions
							</th>
						</tr>
					</thead>
					<tbody className="text-center">
						{loading ? (
							<tr>
								<td className="px-4 py-6 text-gray-600" colSpan="8">
									Loading students...
								</td>
							</tr>
						) : filteredStudents.length === 0 ? (
							<tr>
								<td className="px-4 py-6 text-gray-600" colSpan="8">
									{students.length === 0
										? "No students yet. Add a student to get started."
										: "No students match your search."}
								</td>
							</tr>
						) : (
							filteredStudents.map((student) => (
								<tr key={student.id} className="border-b">
									<td className="px-4 py-2">{student.id}</td>
									<td className="px-4 py-2">{student.firstName}</td>
									<td className="px-4 py-2">{student.lastName}</td>
									<td className="px-4 py-2">{student.email}</td>
									<td className="px-4 py-2">{student.department}</td>
									<td className="px-2 py-2">
										<Link
											to={`/student-profile/${student.id}`}
											className="text-blue-600 hover:text-blue-800"
											aria-label={`View ${student.firstName}`}
										>
											<FaEye size={18} />
										</Link>
									</td>
									<td className="px-2 py-2">
										<Link
											to={`/edit-student/${student.id}`}
											className="text-yellow-600 hover:text-yellow-800"
											aria-label={`Edit ${student.firstName}`}
										>
											<FaEdit size={18} />
										</Link>
									</td>
									<td className="px-2 py-2">
										<button
											type="button"
											className="text-red-600 hover:text-red-800 disabled:opacity-50"
											disabled={deletingId === student.id}
											onClick={() => handleDelete(student.id)}
											aria-label={`Delete ${student.firstName}`}
										>
											<FaTrashAlt size={18} />
										</button>
									</td>
								</tr>
							))
						)}
					</tbody>
				</table>
			</div>
		</section>
	);
};

export default StudentsView;
