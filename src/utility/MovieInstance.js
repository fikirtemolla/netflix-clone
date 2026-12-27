import axios from "axios";

const movieInstance = axios.create({
  baseURL: "/api/tmdb",
});

export { movieInstance };
