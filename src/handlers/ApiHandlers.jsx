import { API_KEY, BASE_URL } from "../backend.js";

async function getMovies(query) {
  try {
    const res1 = await fetch(
      `${BASE_URL}?s=${query}&apikey=${API_KEY}&type=movie`
    );
    const data1 = await res1.json();

    const res2 = await fetch(
      `${BASE_URL}?s=${query}&page=2&apikey=${API_KEY}&type=movie`
    );
    const data2 = await res2.json();

    // Combine the two pages to get ~20 movies
    const movies = [...(data1.Search || []), ...(data2.Search || [])];
    return movies;
  } catch (error) {
    console.log(error);
    return [];
  }
}
async function getMovieById(id) {
  try {
    let response = await fetch(`${BASE_URL}?i=${id}&apikey=${API_KEY}`, {
      Method: "GET",
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
}
async function getMovieBySearch(searchText, year) {
  try {
    let response;
    if (searchText !== "" && year !== "") {
      response = await fetch(
        `${BASE_URL}?s=${searchText}&apikey=${API_KEY}&type=movie&y=2018`
      );
    } else {
      response = await fetch(
        `${BASE_URL}?s=${searchText}&apikey=${API_KEY}&type=movie`
      );
    }

    const data = await response.json();
    return data.results;
  } catch (error) {
    console.log(error);
  }
}

export { getMovies, getMovieById, getMovieBySearch };
