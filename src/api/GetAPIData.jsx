export const getMoviesData = async () => {
  try {
    const response = await fetch("https://www.omdbapi.com/?i=tt3896198&apikey=3528c12e&s=batman&page=1"
);
    const data = response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};




