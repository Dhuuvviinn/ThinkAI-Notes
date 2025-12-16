import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import { use } from "react";

export const loginCase = createAsyncThunk(
    'auth/loginCase',
    async ({ email, password }, thunkAPI) => {
        try {
            const res = await fetch("http://localhost:8000/api/login/",{
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
                credentials: "include",
            })  
            
            if (!res.ok){
                throw new Error("Login failed");
            }

            const data = await res.json();
            
            return data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const SignUpCase = createAsyncThunk(
    "auth/signUp",
    async({email,password},thunkAPI)=>{
        console.log(email,password,"data from signup case");
        try{
            const res = await fetch("http://localhost:8000/api/signin/",{
                method:"POST",
                body:JSON.stringify({email,password}),
                headers:{"Content-Type":"application/json" },
                    credentials:"include",
            })

            const data = await res.json();
            console.log(data,"data from signup case response");
            return data;
        }
        catch(error){
            return thunkAPI.rejectWithValue(error.message || "Sign Up Failed");
        }
    }
)

export const checkAuthCase = createAsyncThunk(
    'auth/checkAuthCase',
    async(_,thunkAPI)=>{
        try{
            const res = await fetch("http://localhost:8000/api/me/",{
                method:"GET",
                headers:{
                    "Content-Type":"application/json",  
            },
        
                credentials:"include",
            });
        console.log("Inside checkAuthCase",res);

            if (!res.ok){
                return thunkAPI.rejectWithValue("Not Authenticated");
            }

            const data = await res.json();
            console.log(data,"data from check auth case");
            return data;
        }
        catch(error){
            return thunkAPI.rejectWithValue(error.message || "Failed to authenticate");     
        }
    }
)

export const logoutAsyncThunk = createAsyncThunk(
    'auth/logout',
    async(_,thunkAPI)=>{
        console.log("Inside logoutAsyncThunk");
        try{    
            const res = await fetch("http://localhost:8000/api/logout/",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json",
            },
                credentials:"include",
            }); 
            if (!res.ok){
                throw new Error("Logout failed");
            }

            return;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
)

const loginSlice = createSlice({
    name: 'auth',
    initialState: {
        username:"",
        accessToken:"",
        error:"",
        isLoggedIn: false, 
        loading: false 
},
    reducers: {
    },
    extraReducers: (builder) => {
        // builder.loginCase(
        builder.addCase(loginCase.pending,(state)=>{
            state.loading = true;
            state.error = "";
        }),
        builder.addCase(loginCase.fulfilled,(state,action)=>{
            state.loading = false;
            state.isLoggedIn=true;
            state.username=action.payload.username;
            state.accessToken=action.payload.access;
            state.error="";
        }),
        builder.addCase(loginCase.rejected,(state,action)=>{
            state.loading = false;
            state.isLoggedIn=false;
            state.username="";
            state.accessToken="";
            state.error=action.payload;
        }),
        builder.addCase(checkAuthCase.pending, (state) => {
      state.loading = true;
      state.error = "";
    });

    builder.addCase(checkAuthCase.fulfilled, (state, action) => {
      state.loading = false;
      state.isLoggedIn = true;
      state.username = action.payload.username; 
      state.error = "";
    });

    builder.addCase(checkAuthCase.rejected, (state) => {
      state.loading = false;
      state.isLoggedIn = false;
      state.username = "";
    });
    builder.addCase(logoutAsyncThunk.pending, (state) => {
      state.loading = true;
      state.error = "";
    });
    builder.addCase(logoutAsyncThunk.fulfilled, (state) => {
      state.loading = false;
      state.isLoggedIn = false;
      state.username = "";
      state.accessToken = "";
      state.error = ""; 
    });
    builder.addCase(logoutAsyncThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;     
    });
    }
})

// const LogoutSlice = createSlice({
//     name:"logout",
//     initialState:{},
//     reducers:{}
// })
export const {login} = loginSlice.actions;
export default loginSlice.reducer;