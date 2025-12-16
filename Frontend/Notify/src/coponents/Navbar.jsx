import { FaSquarePlus } from "react-icons/fa6";
import { CiSearch } from "react-icons/ci";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import "../coponents/Navbar.css";
import {  checkAuthCase, logoutAsyncThunk } from "../reduxSystem/ReduxSlices";

const Navbar = ({ validation }) => {
  const { username } = useSelector((state) => state.login);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handlelogout = async() => {
      try {
    await dispatch(logoutAsyncThunk()).unwrap();
    navigate("/login", { replace: true });
  } catch (err) {
    console.log("Logout failed:", err);
    // even if API fails, you can still force logout locally:
    navigate("/login", { replace: true });
  }
  };

  return (
    <nav className="navbar-wrap">
      <div className="navbar-inner">
        <Link className="brand" to="/">
          ThinkAI Notes
        </Link>

        {validation && (
          <>
            <div className="nav-center">
              <div className="search-wrap">
                <input
                  className="search-input"
                  type="search"
                  placeholder="Search notes..."
                />
                <button className="search-btn" type="button" aria-label="Search">
                  <CiSearch size={20} />
                </button>
              </div>

              <Link to="/add-notes" className="link-btn">
                <button className="btn-outline">
                  <FaSquarePlus />
                  <span>Add Notes</span>
                </button>
              </Link>
              <Link to="/note-detail" className="link-btn">
                <button className="btn-outline">
                  <FaSquarePlus />
                  <span> Notes</span>
                </button>
              </Link>
            </div>

            <div className="nav-right">
              <span className="user-pill">{username || "User"}</span>
              <button className="btn-dark" onClick={handlelogout} type="button">
                Logout
              </button>
            </div>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
