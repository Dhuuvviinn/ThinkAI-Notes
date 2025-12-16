import {configureStore} from '@reduxjs/toolkit';
import loginReducer  from './ReduxSlices';
import NotesReducer from './NotesReducer';

const store = configureStore({
    reducer: {
       login:loginReducer,
       notes:NotesReducer,
    },
}); 

export default store;