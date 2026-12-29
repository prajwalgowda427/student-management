const Search = ({ search, setSearch }) => {
	return (
		<div className="mb-5">
			<label htmlFor="student-search" className="sr-only">
				Search students
			</label>
			<input
				id="student-search"
				className="w-full md:w-1/2 px-4 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
				type="search"
				placeholder="Search by name, email or department..."
				value={search}
				onChange={(e) => setSearch(e.target.value)}
			/>
		</div>
	);
};

export default Search;
