import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchStudentById, getErrorMessage } from "../../api/studentApi";

const StudentProfile = () => {
	const { id } = useParams();
	const [student, setStudent] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	const loadStudent = useCallback(async () => {
		setLoading(true);
		setError("");
		try {
			setStudent(await fetchStudentById(id));
		} catch (err) {
			setError(getErrorMessage(err));
		} finally {
			setLoading(false);
		}
	}, [id]);

	useEffect(() => {
		loadStudent();
	}, [loadStudent]);

	if (loading) {
		return (
			<section className="bg-gray-100 py-8 px-4">
				<p className="text-center text-gray-600">Loading student...</p>
			</section>
		);
	}

	if (error || !student) {
		return (
			<section className="bg-gray-100 py-8 px-4">
				<div className="max-w-xl mx-auto bg-white shadow-lg rounded-lg p-6 text-center">
					<div role="alert" className="mb-4 rounded-lg bg-red-100 px-4 py-3 text-red-700">
						{error || "Student not found"}
					</div>
					<Link
						to="/view-students"
						className="inline-block bg-yellow-500 text-white py-2 px-6 rounded-lg hover:bg-yellow-600"
					>
						Back to Students
					</Link>
				</div>
			</section>
		);
	}

	const initials = `${student.firstName?.[0] ?? ""}${student.lastName?.[0] ?? ""}`.toUpperCase();

	return (
		<section className="bg-gray-100 py-8 px-4">
			<div className="container mx-auto">
				<div className="flex flex-wrap">
					<div className="w-full lg:w-3/12 px-2 lg:px-4">
						<div className="bg-white shadow-lg rounded-lg p-6 text-center mb-8">
							<div className="rounded-full w-32 h-32 mx-auto bg-purple-950 text-white flex items-center justify-center text-3xl font-semibold">
								{initials || "?"}
							</div>
							<h5 className="text-xl font-semibold mt-4">{`${student.firstName} ${student.lastName}`}</h5>
							<div className="flex justify-center mt-4">
								<Link
									to={`/edit-student/${student.id}`}
									className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600"
								>
									Edit Student
								</Link>
							</div>
						</div>
					</div>

					{/* Profile Details */}
					<div className="w-full lg:w-9/12 px-2 lg:px-4">
						<div className="bg-white shadow-lg rounded-lg p-6 mb-8">
							<div className="space-y-4">
								<div className="flex justify-between">
									<h5 className="text-lg font-medium">First Name</h5>
									<p className="text-gray-600">{student.firstName}</p>
								</div>

								<div className="flex justify-between">
									<h5 className="text-lg font-medium">Last Name</h5>
									<p className="text-gray-600">{student.lastName}</p>
								</div>

								<div className="flex justify-between">
									<h5 className="text-lg font-medium">Email</h5>
									<p className="text-gray-600">{student.email}</p>
								</div>

								<div className="flex justify-between">
									<h5 className="text-lg font-medium">Department</h5>
									<p className="text-gray-600">{student.department}</p>
								</div>
							</div>

							<div className="flex justify-start mt-6">
								<Link
									to="/view-students"
									className="bg-yellow-500 text-white py-2 px-6 rounded-lg hover:bg-yellow-600"
								>
									Back to Students
								</Link>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default StudentProfile;
