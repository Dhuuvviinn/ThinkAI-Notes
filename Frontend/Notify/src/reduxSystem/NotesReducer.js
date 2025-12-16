import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const NotesAsycThunk = createAsyncThunk(
    "notes/fetchNotes",
    async(_,thunkAPI)=>{
        try{
            const res = await fetch("http://localhost:8000/api/notes/",{
                method:"GET",
                headers:{
                    "Content-Type":"application/json",  
            },
                credentials:"include",
            });

            if (!res.ok){
                throw new Error("Failed to fetch notes");
            }
            const data = await res.json();
            console.log("Fetched notes data:", data);
            return data;
        }
        catch(error){
            return thunkAPI.rejectWithValue(error.message || "Failed to fetch notes");     }
    }
)

export const DeleteNotesAsycThunk = createAsyncThunk(
    "notes/deleteNote",
    async(slug,thunkAPI)=>{
        console.log("Deleting note with slug:", slug);
        try{
            const res = await fetch(`http://localhost:8000/api/notes/${slug}/`,{
                method:"DELETE",
                headers:{
                    "Content-Type":"application/json",  
            },
                credentials:"include",
            }); 
            console.log("Response from delete request:", res);
            if (!res.ok){
                throw new Error("Failed to delete note");
            }       
            return slug;
        }
        catch(error){
            return thunkAPI.rejectWithValue(error.message || "Failed to delete note");     }        
    }   
)

export const AddNotesAsycThunk = createAsyncThunk("notes/addNote",
    async(noteData,thunkAPI)=>{
        console.log("Adding note with data:", noteData);
        try{
            const res = await fetch("http://localhost:8000/api/notes/",{
                method:"POST",
                headers:{   
                    "Content-Type":"application/json",  
            },
                credentials:"include",
                body:JSON.stringify({title: noteData.title, body: noteData.body, category: noteData.category}),
            });
            if (!res.ok){
                throw new Error("Failed to add note");
            }   
            const data = await res.json();
            console.log("Added note data:", data);
            return data;
                
        }
        catch(error){
            return thunkAPI.rejectWithValue(error.message || "Failed to add note");
        }
    }
)
const NotesSlice =  createSlice({
    name:"notes",
    initialState:{
        notesList:[],
        loading:false,
        filterNotes:[] ,
        error:""
    },
    reducers:{
        notes:(state,action)=>{
            state.notesList = action.payload;
            state.filterNotes = action.payload;
            console.log("Notes added to state", state.filterNotes);
        },
        filterNotes:(state,action)=>{
            const category = action.payload;
            console.log(category);
            if (category === "ALL"){
                state.filterNotes = state.notesList;
            }else{
                state.filterNotes = state.notesList.filter((note)=>note.category === category);
                console.log(state.filterNotes);
            }
          
        },

    },
    extraReducers:(builder)=>{
        builder.addCase(NotesAsycThunk.pending,(state)=>{
            state.loading = true;
            state.error = "";
        });
        builder.addCase(NotesAsycThunk.fulfilled,(state,action)=>{ 
              
            state.loading = false;
            state.notesList = action.payload;
            state.filterNotes = action.payload;
            state.error = "";
            console.log("Notes fetched successfully", state.notesList);
        });
        builder.addCase(NotesAsycThunk.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload || "Failed to fetch notes";
        });
        builder.addCase(DeleteNotesAsycThunk.pending,(state)=>{
            state.loading = true;
            state.error = "";
        });
        builder.addCase(DeleteNotesAsycThunk.fulfilled,(state,action)=>{
            state.loading = false;
            state.notesList = state.notesList.filter(note => note.slug !== action.payload);
            state.filterNotes = state.filterNotes.filter(note => note.slug !== action.payload);
            state.error = "";
        }); 
        builder.addCase(DeleteNotesAsycThunk.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload || "Failed to delete note";
        });
        builder.addCase(AddNotesAsycThunk.pending,(state)=>{
            state.loading = true;
            state.error = "";
        });
        builder.addCase(AddNotesAsycThunk.fulfilled,(state,action)=>{
            state.loading = false;
            state.notesList.push(action.payload);
            state.filterNotes.push(action.payload);
            state.error = "";
        });
        builder.addCase(AddNotesAsycThunk.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload || "Failed to add note";
        });
    }
})

export const { notes ,filterNotes} = NotesSlice.actions;
export default NotesSlice.reducer;

