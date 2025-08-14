import axios from "axios";

const API_KEY = "277facd148d820f892fa715e61ac4f6f";

axios.defaults.baseURL ="https://api.themoviedb.org/3"

const requests={
            fetchTrending: `/trending/all/week?api_key=${API_KEY}&language=en-US`,
            fetchNetflixOriginals: `/discover/tv?api_key=${API_KEY}&with_networks=213`,
            fetchTopRated: `/movie/top_rated?api_key=${API_KEY}&language=en-US`,
            fetchActionMovies: `/discover/movie?api_key=${API_KEY}&with_genres=28`,
            fetchComedyMovies: `/discover/movie?api_key=${API_KEY}&with_genres=35`,
            fetchHorrorMovies: `/discover/movie?api_key=${API_KEY}&with_genres=27`,
            fetchRomanceMovies: `/discover/movie?api_key=${API_KEY}&with_genres=10749`,
            fetchDocumentaries: `/discover/movie?api_key=${API_KEY}&with_genres=99`,
}

export default requests