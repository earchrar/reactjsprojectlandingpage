import {createSlice,createAsyncThunk} from '@reduxjs/toolkit'
import axios from 'axios'

// Mock API Service

const mockdatas =  [

    {
        id:1,
        name:"Web Development",
        category: "technology",
        description: "Fast, secure and responsive websites built to grow your business online.",
        price:5000,
        duration:"4-6 weeks",
        image:"https://blog.zegocloud.com/wp-content/uploads/2024/03/types-of-web-development-services.jpg",
        features:["Responsive Layout","SEO Friendly","Fast Performance","Cross-browser Support"],
        rating:4.8,
        review:124,
        support:"6 months free support"
    },

    {
        id:2,
        name:"Mobile App Development",
        category: "technology",
        description: "User-friendly iOS and Android apps designed for smooth, reliable performance.",
        price:8000,
        duration:"6-8 weeks",
        image:"https://img.magnific.com/free-vector/app-development-banner_33099-1720.jpg?semt=ais_hybrid&w=740&q=80",
        features:["iOS & Android","Offline Access","Push Notifications"],
        rating:4.2,
        review:89,
        support:"10 months free support"
    },

    {
        id:3,
        name:"UI/UX Design",
        category: "design",
        description: "Clean, intuitive interfaces that make your product easy and enjoyable to use.",
        price:3000,
        duration:"2-3 weeks",
        image:"https://admin.wac.co/uploads/Blog%20Media/ux_ui-01-3_5915c7e99f7fc2e0.jpg",
        features:["User Research","Wireframes","Interactive Prototypes"],
        rating:3.8,
        review:156,
        support:"3 months free support"
    },

    {
        id:4,
        name:"Digital Marketing",
        category: "marketing",
        description: "Data-driven campaigns that increase your reach, traffic and customer engagement.",
        price:2000,
        duration:"Ongoing",
        image:"https://s44783.pcdn.co/in/wp-content/uploads/sites/3/2022/02/digital-marketing-2.jpg.optimal.jpg",
        features:["Search Optimization","Social Media","Content Planning"],
        rating:4.6,
        review:203,
        support:"Ongoing support"
    },

    {
        id:5,
        name:"Cloud Solutions",
        category: "technology",
        description: "Secure and scalable cloud services that keep your systems running smoothly.",
        price:6000,
        duration:"3-4 weeks",
        image:"https://s3-ap-south-1.amazonaws.com/ricedigitals3bucket/AUPortalContent/2021/08/12060931/Untitled-design-88.png",
        features:["Cloud Migration","DevOps Setup","24/7 Monitoring"],
        rating:3.6,
        review:67,
        support:"24/7 monitoring"
    },

    {
        id:6,
        name:"Creative Graphic Design",
        category: "design",
        description: "Eye-catching visuals that give your brand a clear and memorable identity.",
        price:2500,
        duration:"3-4 weeks",
        image:"https://www.accesscreative.ac.uk/wp-content/uploads/2024/07/Graphic-design-students-on-work-experience.jpg",
        features:["Logo Design","Color Palette","Brand Guidelines"],
        rating:4.9,
        review:178,
        support:"Unlimited support"
    },

];

const servicesAPI = {

    fetchServices: async() => {

        // simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));

        return mockdatas;
    },

    bookServices: async(serviceID,bookingData) => {

        // simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));

        const data = {
            id:Date.now(),
            ...bookingData,
            status:'confirmed',
            bookingDate:new Date().toISOString()
        };

        console.log(`Service ID: ${serviceID} booked with data : `,data);

        return data;

    }

}

export const fetchServices = createAsyncThunk('services/fetchServices',async (_,{rejectWithValue}) => {
    try{
        const data = await servicesAPI.fetchServices();
        return data;
    }catch(error){
        return rejectWithValue(error.message);
    }
});

export const fetchBookServices = createAsyncThunk('services/fetchBookServices',async ({serviceID,bookingData},{rejectWithValue}) => {
    try{
        const data = await servicesAPI.bookServices(serviceID,bookingData);
        return data;
    }catch(error){
        return rejectWithValue(error.message);
    }
});

const initialFilters = {
    category: 'all',
    priceRange: { min: 0, max: 10000 },
    rating: 0
};

const serviceSlice = createSlice({

    name:'services',

    initialState:{
        datas:[],
        bookings:[],
        loading: false,
        error: null,
        bookingLoading: false,
        bookingError: null,
        filters: initialFilters
    },

    reducers:{

        clearError:(state)=>{
            state.error = null;
            state.bookingError = null;
        },

        setFilters(state,action){
            state.filters = {...state.filters,...action.payload}
        },
        clearFilters(state){
            state.filters = initialFilters;
        }
    },

    extraReducers:(builder)=>{
        builder

            // Fetch Services
                .addCase(fetchServices.pending,(state)=>{
                    state.loading = true;
                    state.error = null;
                })
                .addCase(fetchServices.fulfilled,(state,action)=>{
                    state.loading = false;
                    state.datas = action.payload;
                })
                .addCase(fetchServices.rejected,(state,action)=>{
                    state.loading = false;
                    state.error = action.error.message || 'Failed to load services';
                })

            // Fetch Services
                .addCase(fetchBookServices.pending,(state)=>{
                    state.bookingLoading = true;
                    state.bookingError = null;
                })
                .addCase(fetchBookServices.fulfilled,(state,action)=>{
                    state.bookingLoading = false;
                    state.bookings.push(action.payload);
                })
                .addCase(fetchBookServices.rejected,(state,action)=>{
                    state.bookingLoading = false;
                    state.bookingError = action.error.message || 'Failed to load services';
                })

    }

})

export const {clearError,setFilters,clearFilters} = serviceSlice.actions;
export default serviceSlice.reducer;