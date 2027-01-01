import {createSlice,createAsyncThunk} from '@reduxjs/toolkit'
import axios from 'axios'

const BASEURL = `http://localhost:5000/api/todos`;

// Thunk to fetch users
export const fetchtodos = createAsyncThunk('todos/fetchtodos',async (obj,thunkAPI)=>{
    try{
        const res = await axios.get(BASEURL);
        return thunkAPI.fulfillWithValue(res.data);
    }catch(error){
        return thunkAPI.rejectWithValue("Something went wrong in fetchtodos ",error);
    }
});

// Thunk to add users
export const addtodo = createAsyncThunk('todos/addtodo',async (title,thunkAPI)=>{
    try{
        const res = await axios.post(BASEURL,{title});
        return thunkAPI.fulfillWithValue(res.data);
    }catch(error){
        return thunkAPI.rejectWithValue("Something went wrong in addtodo ",error);
    }
});

// Thunk to edit users
export const updatetodo = createAsyncThunk('todos/updatetodo',async (obj,thunkAPI)=>{
    try{
        const res = await axios.put(`${BASEURL}/${obj.id}`,obj);
        return thunkAPI.fulfillWithValue(res.data);
    }catch(error){
        return thunkAPI.rejectWithValue("Something went wrong in updatetodo ",error);
    }
});

// Thunk to delete users
export const deletetodo = createAsyncThunk('todos/deletetodo',async (id,thunkAPI)=>{
    try{
        await axios.delete(`${BASEURL}/${id}`);
        return id;
    }catch(error){
        return thunkAPI.rejectWithValue("Something went wrong in deletetodo ",error);
    }
});

export const todoSlice = createSlice({

    name:"todos",
    initialState:{
        todos:[],
        loading: false,
        error: null,
    },

    extraReducers:(builder)=>{
        builder
          .addCase(fetchtodos.pending, (state) => {
            state.loading = true;
            state.error = null;
          })
          .addCase(fetchtodos.fulfilled, (state, action) => {
            state.loading = false;
            state.error = null;
            state.todos = action.payload;
          })
          .addCase(fetchtodos.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
          })
          .addCase(addtodo.fulfilled, (state, action) => {
            state.todos.push(action.payload);
          })
          .addCase(updatetodo.fulfilled, (state, action) => {
            state.loading = false;
            state.error = null;

            // Method 1
            state.todos = state.todos.map(todo=> todo.id === action.payload.id ? action.payload : todo);

            // Method 2
            // const index = state.todos.findIndex(
            //   (todo) => todo.id === action.payload.id,
            // );
            // console.log(index);

            // if (index !== -1) state.todos[index] = action.payload;
          })
          .addCase(deletetodo.fulfilled, (state, action) => {
            state.todos = state.todos.filter(
              (todo) => todo.id !== action.payload,
            );
          });
    }
})

export default todoSlice.reducer;

