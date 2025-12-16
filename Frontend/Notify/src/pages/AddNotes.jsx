import React, { useState } from 'react'
import "../pages/AddNotes.css"
import { useDispatch } from 'react-redux'
import { AddNotesAsycThunk } from '../reduxSystem/NotesReducer'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const AddNotes = () => {
  const [form,setForm] = useState({
    title:"",
    body:"",
    category:""
  })
  const navigate = useNavigate();
  const dispatch = useDispatch();
    const handleSubmit = (e)=>{
        e.preventDefault();
        dispatch(AddNotesAsycThunk(form))
        toast.success("Note Added Successfully");
        navigate("/")
      }
      return (
        <form>
      <h5>Add New Note</h5>
      <div className="mb-3">
        <label htmlFor="exampleFormControlInput1" className="form-label">
          Title
        </label>
        <input
          type="email"
          className="form-control"
          id="exampleFormControlInput1"
          placeholder="Enter note's title"
          onChange={(e)=>{setForm({...form,title:e.target.value})}}
        />
      </div>

      <div className="mb-3">
        <label htmlFor="exampleFormControlTextarea1" className="form-label">
          Content
        </label>
        <textarea
          className="form-control"
          id="exampleFormControlTextarea1"
          rows={4}
          placeholder="Enter note's content"
          onChange={(e)=>{setForm({...form,body:e.target.value})}}
        ></textarea>
      </div>

      <div className="mb-3">
      <label htmlFor="exampleFormControlTextarea1" className="form-label">
          Note's category
        </label>
      <select className="form-select" aria-label="Default select example" style={{height: "40px"}} onChange={(e)=>{setForm({...form,category:e.target.value})}}>
          <option selected>ALL</option>
          <option value="BUSINESS">BUSINESS</option>
          <option value="PERSONAL">PERSONAL</option>
          <option value="IMPORTANT">IMPORTANT</option>
        </select>
      </div>

      <button type='submit' className="btn btn-dark d-flex justify-content-center" onClick={handleSubmit} style={{width:"100%"}}>Add Note</button>
    </form>
  )
}

export default AddNotes
