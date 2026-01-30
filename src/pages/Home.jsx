import MovieCards from "../components/MovieCards";
import { useState } from "react";
import "../css/Home.css";


function Home(){

    const [searchQuery, setSearchQuery]= useState("");

    const movies=[
        {id: 1, title: "Kantara", release_date: "2023", },
        {id: 2, title: "KGF", release_date: "2018", },
        {id: 3, title: "Salaar", release_date: "2023", },
        {id: 4, title: "KGF-2", release_date: "2023", },
        {id: 5, title: "Pushpaa", release_date: "2024", }    
    ]

    const handleSearch = (event) => {
        e.preventDefault();
        alert("Searching for: " + searchQuery);
        setSearchQuery("");
    }
    return(
        <div className="home">
            <form onSubmit={handleSearch} className="search-form">
                <input type="text" 
                       placeholder="Search movies..." 
                       value={searchQuery} 
                       onChange={(e)=>{setSearchQuery(e.target.value)}}
                       className="search-input"/>
                <button type="submit" className="search-btn">Search</button>
            </form>
            <div className="movie-grid">
                {movies.map( (movie) => <MovieCards movie={movie} key={movie.id}/>)}

            </div>
        </div>
    );
}
export default Home;