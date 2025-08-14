import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteMovie } from '../movieSlice';

export const  MovieList = ()=> {
    const moviesList=useSelector((state)=>state.movies.movies);
     // console.log(moviesList);
    const dispatch=useDispatch();
     
    const handleDeleteMovie = (id) =>{
     dispatch(deleteMovie(id))
    }

  return (
    <div>
       
       <h1> Movie List</h1>
       {moviesList.map((movie)=>{
        return <div key={movie.id}>
            <h4>{movie.name} <button onClick={()=> handleDeleteMovie(movie.id)}>Delete Movie</button></h4>
            <p>{movie.year} </p>
        </div>
       })}
    </div>
  )
}
