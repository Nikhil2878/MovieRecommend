import {createBrowserRouter, RouterProvider} from "react-router-dom";
import { Home } from "./Pages/Home";
import { About } from "./Pages/About";
import { Movie } from "./Pages/Movie";
import { Contact, contactData } from "./Pages/Contact";
import AppLayout from "./components/layout/AppLayout";
import "./App.css";
import { ErrorPage } from "./Pages/ErrorPage";

import { MovieDetails } from "./UI/MovieDetails";
import { getMovieDetails } from "./api/GetMovieDetails";
import { getMoviesData } from "./api/GetAPIData";
import { SignIn } from "./Pages/SignIn";
import { SignUp } from "./Pages/SignUp";
import { MovieRecommender } from "./Pages/MovieRecommender";

const App = () => {
  const router = createBrowserRouter([
    {
      path:"/",
      element: <AppLayout />,
      errorElement: <ErrorPage />,
      children: [
        {
      path:"/",
      element: <Home/>,
    },
    {
      path:"/About",
      element: <About />,
    },
    {
      path:"/Movie",
      element: <Movie />,
      loader: getMoviesData,
    },
     {
      path:"/movierecommender",
      element: <MovieRecommender />,
          },
    {
      path:"/signin",
      element: <SignIn />,
    },
    {
      path:"/signup",
      element: <SignUp />,
    },
    {
      path:"/Movie/:movieID",
      element: <MovieDetails />,
      loader: getMovieDetails,
    },
    {
      path:"/Contact",
      element: <Contact />,
      action: contactData,
    },
      ]
    },
    
  ])
  return <RouterProvider router={router} /> 

}
export default App;