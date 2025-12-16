import React from 'react'
import { useDispatch } from 'react-redux';
import { filterNotes } from '../reduxSystem/NotesReducer';

const Filter = () => {
  const dispatch = useDispatch();

  return (
    <div className="container" style={{width: "500px", margin: "20px auto"}}>
        <select className="form-select" aria-label="Default select example" style={{height: "50px"}} onChange={(e)=>dispatch(filterNotes(e.target.value))}>
          <option selected>ALL</option>
          <option value="BUSINESS">Business</option>
          <option value="PERSONAL">Personal</option>
          <option value="IMPORTANT">Important</option>
        </select>
      </div>
  )
}

export default Filter