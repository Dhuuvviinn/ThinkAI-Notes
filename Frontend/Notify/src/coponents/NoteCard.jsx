import { FaNoteSticky } from "react-icons/fa6";
// import { FaBookOpenReader } from "react-icons/fa6";

import { MdMarkUnreadChatAlt } from "react-icons/md";
import { Link } from "react-router-dom";
import { AiFillDelete } from "react-icons/ai";
import Model from "../pages/Model";
import { useState } from "react";

const NoteCard = ({ color, notes }) => {
  const modelID = `exampleModal-${notes.slug}`;

  return (
    <div className="col-md-4 single-note-item all-category text-decoration-none text-dark mb-3">
      <Link to={`/note-detail/${notes.slug}`} className="text-decoration-none">
      <div className="card card-body">
        <span className="side-stick" style={{ backgroundColor: color }}></span>
        <FaNoteSticky style={{ marginLeft: "auto", color: color }} />
        <h5 className="note-title text-truncate w-75 mb-0" data-noteheading="Book a Ticket for Movie" style={{color: color}}>{notes.title}</h5>
        {/* <span>{notes.slug}</span> */}
        <p className="note-date font-12 text-muted">
          {new Date(notes.created_at).toLocaleString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </p>

        <div className="note-content">
          <p className="note-inner-content text-muted" data-notecontent="Blandit tempus porttitor aasfs. Integer posuere erat a ante venenatis.">{notes.body.slice(0, 100)}...</p>
        </div>
        <div className="d-flex align-items-center justify-content-between space-between">
          <Link to="/notes-detail">
            <span className="mr-1"><MdMarkUnreadChatAlt style={{ fontSize: "25px", cursor: "pointer", color: color }} /></span>
          </Link>
          <AiFillDelete style={{ fontSize: "25px", cursor: "pointer", color: color }} data-bs-toggle="modal" data-bs-target={`#${modelID}`} />
          <Model noteTitle={notes} modelID={modelID} />
          <>
            <div class="modal fade" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
              <div class="modal-dialog">
                <div class="modal-content">
                  <div class="modal-header">
                    <h1 class="modal-title fs-5" id="staticBackdropLabel">Modal title</h1>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                  </div>
                  <div class="modal-body">
                    ...
                  </div>
                  <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button type="button" class="btn btn-primary">Understood</button>
                  </div>
                </div>
              </div>
            </div>

          </>
        </div>
      </div>
      </Link>
    </div>
  )
}

export default NoteCard