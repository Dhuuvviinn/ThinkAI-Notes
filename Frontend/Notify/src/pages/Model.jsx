import { useDispatch } from "react-redux";
import "../pages/Model.css";
import { DeleteNotesAsycThunk, NotesAsycThunk } from "../reduxSystem/NotesReducer";
import { toast } from "react-toastify";

const Model = ({noteTitle, modelID}) => {
const dispatch = useDispatch();  
const handleButton = async() => {
    dispatch(DeleteNotesAsycThunk(noteTitle.slug));
    toast.success("Note Deleted Successfully");
}  
  return (
    <>

<div className="modal fade" id={modelID} tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div className="modal-dialog">
    <div className="modal-content">
      <div className="modal-header">
        <h1 className="modal-title fs-5" id="exampleModalLabel">{noteTitle.title}</h1>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div className="modal-body text-center p-4">
        {noteTitle.slug}
        <h2>Delete Note</h2>
        <p>Are you you want to Delete this note?</p>
      </div>
      <div className="modal-footer">
        <button type="button" className="btn btn-danger" data-bs-dismiss="modal"  onClick={handleButton}>Delete</button>
        <button type="button" className="btn btn-primary" data-bs-dismiss="modal">Cancel</button>
      </div>
    </div>
  </div>
</div>
    </>
  )
}

export default Model
