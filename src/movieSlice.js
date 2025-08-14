import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    movies: [
        {id: 1, name: "Inception", year: 2010}, 
        {id: 2, name: "Interstellar", year: 2014}
    ],
};

const movieSlice= createSlice({
    name: "movies",
    initialState,
    reducers: {
        
        addMovie:(state,action)=>{
            const movieName = {
                id: state.movies.length + 1,
                name: action.payload,
                year: new Date().getFullYear()
            };
           state.movies.push(movieName);
        },

        deleteMovie:(state,action)=>{
            const id = action.payload;
            state.movies = state.movies.filter((movie) => movie.id !== id);
        }
    }
})

export const { addMovie, deleteMovie } = movieSlice.actions;
export default movieSlice.reducer;