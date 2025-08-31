function SearchBar({ search, setSearch }) {
  return (
    <div className="flex justify-center mb-6 mt-6">
      <input
        type="text"
        placeholder="Search recipes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-1/2 p-2 rounded-lg border"
      />
    </div>
  );
}

export default SearchBar;
