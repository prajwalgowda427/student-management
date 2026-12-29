import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { fetchStudentById, getErrorMessage, updateStudent } from "../../api/studentApi";

const inputClass =
	"mt-2 block w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500";

const EditStudent = () => {
	const navigate = useNavigate();
	const { id } = useParams();
	const [student, setStudent] = useState({
		firstName: "",
		lastName: "",
		email: "",
		department: "",
	});
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);
	const [loadError, setLoadError] = useState("");
	const [saveError, setSaveError] = useState("");
	const { firstName, lastName, email, department } = student;

	const loadStudent = useCallback(async () => {
		setLoading(true);
		setLoadError("");
		try {
			const data = await fetchStudentById(id);
			setStudent({
				firstName: data.firstName ?? "",
				lastName: data.lastName ?? "",
				email: data.email ?? "",
				department: data.department ?? "",
			});
		} catch (err) {
			setLoadError(getErrorMessage(err));
		} finally {
			setLoading(false);
		}
	}, [id]);

	useEffect(() => {
		loadStudent();
	}, [loadStudent]);

	const handleInputChange = (e) => {
		setStudent({
			...student,
			[e.target.name]: e.target.value,
		});
	};

	const saveStudent = async (e) => {
		e.preventDefault();
		setSaving(true);
		setSaveError("");
		try {
			await updateStudent(id, student);
			navigate("/view-students");
		} catch (err) {
			setSaveError(getErrorMessage(err));
		} finally {
			setSaving(false);
		}
	};

	return (
		<div className="max-w-4xl mx-auto py-8 px-6 bg-white shadow-lg rounded-lg mt-10 mb-10">
			<h2 className="text-3xl font-bold text-center text-blue-700 mb-6">Edit Student</h2>

			{loading ? (
				<p className="text-center text-gray-600">Loading student...</p>
			) : loadError ? (
				<div className="text-center">
					<div role="alert" className="mb-4 rounded-lg bg-red-100 px-4 py-3 text-red-700">
						{loadError}
					</div>
					<Link
						to="/view-students"
						className="inline-block bg-yellow-500 text-white py-2 px-6 rounded-lg hover:bg-yellow-600"
					>
						Back to Students
					</Link>
				</div>
			) : (
				<form onSubmit={saveStudent} className="space-y-6">
					{saveError && (
						<div role="alert" className="rounded-lg bg-red-100 px-4 py-3 text-red-700">
							{saveError}
						</div>
					)}

					<div>
						<label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
							First Name
						</label>
						<input
							className={inputClass}
							type="text"
							name="firstName"
							id="firstName"
							required
							value={firstName}
							onChange={handleInputChange}
						/>
					</div>

					<div>
						<label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
							Last Name
						</label>
						<input
							className={inputClass}
							type="text"
							name="lastName"
							id="lastName"
							required
							value={lastName}
							onChange={handleInputChange}
						/>
					</div>

					<div>
						<label htmlFor="email" className="block text-sm font-medium text-gray-700">
							Email
						</label>
						<input
							className={inputClass}
							type="email"
							name="email"
							id="email"
							required
							value={email}
							onChange={handleInputChange}
						/>
					</div>

					<div>
						<label htmlFor="department" className="block text-sm font-medium text-gray-700">
							Department
						</label>
						<input
							className={inputClass}
							type="text"
							name="department"
							id="department"
							required
							value={department}
							onChange={handleInputChange}
						/>
					</div>

					<div className="flex flex-col sm:flex-row gap-4 justify-between">
						<button
							type="submit"
							disabled={saving}
							className="w-full md:w-auto bg-green-600 text-white py-2 px-6 rounded-lg hover:bg-green-700 transition duration-300 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-60 disabled:cursor-not-allowed"
						>
							{saving ? "Saving..." : "Save"}
						</button>
						<Link
							to="/view-students"
							className="w-full md:w-auto text-center bg-yellow-500 text-white py-2 px-6 rounded-lg hover:bg-yellow-600 transition duration-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
						>
							Cancel
						</Link>
					</div>
				</form>
			)}
		</div>
	);
};

export default EditStudent;
