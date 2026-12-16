import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search as SearchIcon } from "lucide-react";

function Search({ onDone }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    navigate(`/catalog?search=${encodeURIComponent(query.trim())}`);
    onDone?.();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative 
            w-full 
            md:w-60
            ml-5"
    >
      <SearchIcon
        className="absolute 
                left-3 
                top-1/2 
                h-4 w-4 
                -translate-y-1/2 
                text-muted"
      />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Поиск продукции"
        className="w-full rounded-lg border border-line bg-surface py-2 pl-9 pr-4 text-sm text-ink outline-none placeholder:text-muted focus:border-line"
      />
    </form>
  );
}

export default Search;
