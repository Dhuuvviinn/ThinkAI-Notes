import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../coponents/Notes_Details.css";
import { use } from "react";
import { useDispatch } from "react-redux";
import { DeleteNotesAsycThunk } from "../reduxSystem/NotesReducer";

const Notes_Detail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch()
  useEffect(() => {
    const fetchNote = async () => {
      try {
        // change URL to your backend endpoint
        const res = await fetch(`http://localhost:8000/api/notes/${slug}/`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
        });
        if (!res.ok) throw new Error("Failed to load note");
        const data = await res.json();
        console.log(data);
        setNote(data);
      } catch (err) {
        console.log(err);
        setNote(null);
      } finally {
        setLoading(false);
      }
    };

    fetchNote();
  }, [slug]);

  if (loading) return <div style={{ padding: 20 }}>Loading...</div>;
  if (!note) return <div style={{ padding: 20 }}>Note not found.</div>;

  return (
    <section className="note-details-single">
      <div className="detail-top">
        <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
        <span className="badge">{note.category || "Personal"}</span>
      </div>

      <div className="detail-card">
        <h2 className="detail-title">{note.title}</h2>
        <p className="detail-date">
          {note.created_at ? new Date(note.created_at).toDateString() : ""}
        </p>

        <div className="detail-body">
          {note.body}
        </div>

        <div className="detail-actions">
          <button className="icon-btn">Edit</button>
          <button className="icon-btn danger" onClick={()=>{dispatch(DeleteNotesAsycThunk(slug)), navigate("/")}}>Delete</button>
        </div>
      </div>
    </section>
  );
};

export default Notes_Detail;
