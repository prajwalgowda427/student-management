const Home = () => {
	return (
		<div className="pt-10 px-4">
			<div className="text-center">
				<h2 className="text-3xl font-bold text-black">Welcome to the Student Management System</h2>
				<p className="text-base mt-2">Your platform for managing students efficiently</p>
			</div>
			<div className="text-center my-10 p-4 shadow-2xl shadow-gray-950 rounded-lg bg-green-400 w-full md:w-1/3 m-auto">
				<h3 className="text-xl font-semibold mb-4">What you can do:</h3>
				<ul>
					<li className="p-1">Add, edit and remove student records</li>
					<li className="p-1">Browse all students in one place</li>
					<li className="p-1">Search by name, email or department</li>
					<li className="p-1">Open a student profile to review details</li>
				</ul>
			</div>
		</div>
	);
};

export default Home;
