import React, { use, useState } from 'react'
import { addMovie } from '../movieSlice';
import { useDispatch } from 'react-redux';

export default function MovieInput() {
    const [movieName, setMovieName] =useState("");
    
    const dispatch=useDispatch();
     
    
    const handleAddMovie =() =>{
        if(movieName){
            dispatch(addMovie(movieName));
            setMovieName("");
        }
     }

  return (
    <div>
        <input onChange={(e)=>{setMovieName(e.target.value)}} value={movieName}></input>
        <button onClick={handleAddMovie}>Add Movie</button>
        
    </div>
  )
}
