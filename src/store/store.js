import { configureStore } from "@reduxjs/toolkit";
import clientsaysSlice from './clientsaySlice.js'
import contactfromSlice from './contactFormSlice.js'
import furnitureReducer from './furnitureSlice.js'
import customerReducer from './customerSlice.js'
import propertyReducer from './propertySlice.js'
import serviceReducer from './serviceSlice.js'

const store = configureStore({
    reducer:{
        clientsays: clientsaysSlice,
        contactsforms: contactfromSlice,
        furnitures: furnitureReducer,
        customers: customerReducer,
        properties: propertyReducer,
        services: serviceReducer
    }
});

export default store;
