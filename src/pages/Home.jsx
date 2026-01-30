// import MovieCards from "../components/MovieCards";
// import { useState, useEffect } from "react";
// import { searchMovies, getPopularMovies } from "../services/api";
// import "../css/Home.css";


// function Home(){

//     const [searchQuery, setSearchQuery]= useState("");
//     const [movies, setMovies]= useState([]);
//     const [error, setError]= useState(null);
//     const [loading, setLoading]= useState(true);


//     useEffect(() => {
//     const loadPopularMovies = async () => {
//         try {
//             const popularMovies = await getPopularMovies();
//             console.log(popularMovies); 
//             setMovies(popularMovies);
//         }
//         catch (error) {
//             console.log(error);
//             setError("Failed to load popular movies.");
//         }
//         finally {
//             setLoading(false);
//         }
//     };

//     loadPopularMovies();
// }, []);


//     const handleSearch =  async (event) => {
//         event.preventDefault();
//         // alert("Searching for: " + searchQuery);
//         // setSearchQuery("");
//         if(!searchQuery.trim()) return; 
//         if(loading) return;

//         setLoading(true);
//         try{
//             const results = await searchMovies(searchQuery);
//             setMovies(results);
//             setError(null);
//         }catch(error){
//             console.log(error);
//             setError("Failed to search movies.");
//         }finally{
//             setLoading(false);
//         }
//     }
//     return(
//         <div className="home">
//             <form onSubmit={handleSearch} className="search-form">
//                 <input type="text" 
//                        placeholder="Search movies..." 
//                        value={searchQuery} 
//                        onChange={(e)=>{setSearchQuery(e.target.value)}}
//                        className="search-input"/>
//                 <button type="submit" className="search-btn">Search</button>
//             </form>

//             {error && <div>Error: {error}</div> }

//             {loading? <div>Loading...</div> : 
//                       <div className="movie-grid">
//                       {movies.map( (movie) => <MovieCards movie={movie} key={movie.id}/>)}
//                       </div>}
//         </div>
//     );
// }
// export default Home;

import MovieCards from "../components/MovieCards";
import { useState, useEffect } from "react";
import { searchMovies, getPopularMovies } from "../services/api";
import "../css/Home.css";

function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    const loadPopularMovies = async () => {
        try {
            setLoading(true);
            const popularMovies = await getPopularMovies();
            setMovies(popularMovies);
            setError(null);
        } catch (error) {
            console.log(error);
            setError("Failed to load popular movies.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadPopularMovies();
    }, []);

    const handleSearch = async (event) => {
        event.preventDefault();

        if (!searchQuery.trim()) {
            loadPopularMovies(); // ✅ reload popular movies
            return;
        }

        if (loading) return;

        setLoading(true);
        try {
            const results = await searchMovies(searchQuery);
            setMovies(results);
            setError(null);
        } catch (error) {
            console.log(error);
            setError("Failed to search movies.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="home">
            <form onSubmit={handleSearch} className="search-form">
                <input
                    type="text"
                    placeholder="Search movies..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="search-input"
                />
                <button type="submit" className="search-btn">Search</button>
            </form>

            {error && <div>Error: {error}</div>}

            {loading ? (
                <div>Loading...</div>
            ) : (
                <div className="movie-grid">
                    {movies.map((movie) => (
                        <MovieCards movie={movie} key={movie.id} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Home;
