import { Search, Heart, Clapperboard, Compass } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import SearchBar from "../common/SearchBar";

function Navbar() {
  const navLinks = [
    {
      name: "Home",
      path: "/",
      icon: Clapperboard,
    },
    {
      name: "Discover",
      path: "/discover",
      icon: Compass,
    },
    {
      name: "Watchlist",
      path: "/watchlist",
      icon: Heart,
    },
  ];

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    // 1. Check karo searchQuery empty toh nahi hai
    if (searchQuery.trim().length === 0) {
      return;
    }
    // 2. navigate() se Discover page par bhejo
    navigate(`/discover?query=${encodeURIComponent(searchQuery.trim())}`);
    // 3. Search input clear karo
    setSearchQuery("");
    setSearchOpen(false);
    // 4. Search box close karo
  };
  return (
    <header className="border-b border-zinc-800 bg-zinc-950">
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-tight">
          CINE
          <span className="text-amber-400">SCOPE</span>
        </Link>

        {/* Navigation links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const Icon = link.icon;

            return (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-2 text-sm transition ${
                    isActive
                      ? "text-amber-400"
                      : "text-zinc-400 hover:text-white"
                  }`
                }
              >
                <Icon size={17} />
                {link.name}
              </NavLink>
            );
          })}
        </div>

        {/* Search button */}
        <button
          className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
          aria-label="Search movies"
          onClick={() => setSearchOpen((prev) => !prev)}
        >
          <Search size={21} />
        </button>
      </nav>
      {searchOpen && (
        <SearchBar
          margin="mb-10"
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search movies..."
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
        />
      )}
    </header>
  );
}

export default Navbar;
