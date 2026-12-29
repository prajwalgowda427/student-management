import { Link } from "react-router-dom";

const NavBar = () => {
	return (
		<nav className="bg-purple-950 shadow-lg">
			<div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
				<Link
					className="text-white font-semibold hover:text-blue-400 transition duration-300"
					to="/"
				>
					Student Management
				</Link>
				<ul className="flex flex-wrap items-center gap-4 sm:gap-8">
					<li>
						<Link
							className="text-white hover:text-blue-400 transition duration-300"
							to="/view-students"
						>
							View All Students
						</Link>
					</li>
					<li>
						<Link
							className="text-white hover:text-blue-400 transition duration-300"
							to="/add-students"
						>
							Add New Student
						</Link>
					</li>
				</ul>
			</div>
		</nav>
	);
};

export default NavBar;
