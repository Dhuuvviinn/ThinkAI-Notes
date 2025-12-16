
import { useEffect, useState } from 'react';
import Navbar from './coponents/Navbar'
import NoteCardContainer from './coponents/NoteCardContainer'
import { useSelector } from 'react-redux';
import { checkAuthCase } from './reduxSystem/ReduxSlices';
import { useDispatch } from 'react-redux';
import Loader from './pages/Loader';
import SignUp from './coponents/SignUp';
import Login from './coponents/Login';
import { Route,Outlet,Routes,Navigate } from 'react-router-dom';
import Home from './coponents/Home';
import { NotesAsycThunk } from './reduxSystem/NotesReducer';
import AddNotes from './pages/AddNotes';
import AiChatFloat from './coponents/AiChatFloat';
import Notes_Detail from './coponents/Notes_Detail';
function PrivateRoute({isLoggedIn,loading}){
  if(loading)(
     <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "80vh" }}>
        <Loader />
      </div>
  )
  return isLoggedIn ? <Outlet/> : <Navigate to="/login" />
}

function PublicRoute({isLoggedIn,loading}){
  if(loading)(
     <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "80vh" }}>
        <Loader />
      </div>
  )
  return !isLoggedIn ? <Outlet/> : <Navigate to="/" />
}


function App() {
  const {isLoggedIn,loading} = useSelector((state)=>state.login)

  const dispatch = useDispatch();
  useEffect(()=>{
    dispatch(checkAuthCase());
  },[])
  useEffect(() => {
  if (isLoggedIn) {
    dispatch(NotesAsycThunk());
  }
}, [isLoggedIn,dispatch]);
  return (
    <>
    <Navbar validation={isLoggedIn} />
    {

    isLoggedIn && <AiChatFloat/>
    }
    <Routes>
      <Route  element={<PrivateRoute isLoggedIn={isLoggedIn} loading={loading} />}>
        <Route path='/' element={<Home/>}/>
        <Route path='/add-notes' element={<AddNotes/>}/>
        <Route path='/note-detail/:slug' element={<Notes_Detail/>}/>
        {/* <Route path='*' element={<Navigate to="/"/>}/> */}
      </Route>
      <Route element={<PublicRoute isLoggedIn={isLoggedIn} loading={loading} />}>
        <Route path='/login' element={<Login/>}/>
        <Route path='/signup' element={<SignUp/>}/>
      </Route>

    </Routes>
    </>
    
  )
}

export default App
