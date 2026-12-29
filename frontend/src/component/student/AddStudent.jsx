import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createStudent, getErrorMessage } from "../../api/studentApi";

const initialForm = {
	firstName: "",
	lastName: "",
	email: "",
	department: "",
};

const inputClass =
	"mt-2 block w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500";

const AddStudent = () => {
	const navigate = useNavigate();
	const [student, setStudent] = useState(initialForm);
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState("");
	const { firstName, lastName, email, department } = student;

	const handleInputChange = (e) => {
		setStudent({
			...student,
			[e.target.name]: e.target.value,
		});
	};

	const saveStudent = async (e) => {
		e.preventDefault();
		setSaving(true);
		setError("");
		try {
			await createStudent(student);
			navigate("/view-students");
		} catch (err) {
			setError(getErrorMessage(err));
		} finally {
			setSaving(false);
		}
	};

	return (
		<div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-10 mb-10">
			<h2 className="text-3xl font-semibold text-center mb-6 text-gray-800">Add Student</h2>
			{error && (
				<div role="alert" className="mb-4 rounded-lg bg-red-100 px-4 py-3 text-red-700">
					{error}
				</div>
			)}
			<form onSubmit={saveStudent} className="space-y-6">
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
						className="w-full md:w-auto bg-blue-600 text-white py-2 px-6 rounded-lg hover:bg-blue-700 transition duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60 disabled:cursor-not-allowed"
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
		</div>
	);
};

export default AddStudent;
