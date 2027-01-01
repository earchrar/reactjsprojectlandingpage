import {createSlice,createAsyncThunk} from '@reduxjs/toolkit'
import axios from 'axios'

const API_URL = `https://dummyjson.com/users?limit=`;

export const fetchcustomers = createAsyncThunk('customers/fetchCustomers',async ({limit = 24}={}) => {

    const {data} = await axios.get(`${API_URL}${limit}`);
    // console.log(data);
    // console.log(data.users);

    const customers = data.users.map(user=>({
        id:user.id,
        name:`${user.firstName} ${user.lastName}`,
        company:`${user.company.name}`,
        title:`${user.company.title}`,
        city:`${user.address.city}`,
        avatar:user.image,
        review:"It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged.",
        favourite:false,
        rating:(user.id % 5) + 1 // 1 to 5
    }));

    // console.log(customers);

    return customers;
});

const customerSlice = createSlice({

    name:'customers',

    initialState:{
        datas:[],
        loading: false,
        error: null
    },

    reducers:{
        toggleFavourite(state,action){
            const id = action.payload;
            const foundata = state.datas.find(data=> data.id === id);
            if(foundata) foundata.favourite = !foundata.favourite;
        }
    },

    extraReducers:(builder)=>{
        builder
            .addCase(fetchcustomers.pending,(state)=>{
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchcustomers.fulfilled,(state,action)=>{
                state.loading = false;
                state.datas = action.payload;
            })
            .addCase(fetchcustomers.rejected,(state,action)=>{
                state.loading = false;
                state.error = action.error.message || 'Failed to load customers';
            })
    }

})

export const {toggleFavourite} = customerSlice.actions;
export default customerSlice.reducer;