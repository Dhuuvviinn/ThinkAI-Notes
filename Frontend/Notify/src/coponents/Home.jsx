  import React, { useEffect } from 'react'
  import Filter from './Filter'
  import NoteCardContainer from './NoteCardContainer'
  import { useDispatch, useSelector } from 'react-redux'
  import Loader from '../pages/Loader'
  import { filterNotes } from '../reduxSystem/NotesReducer'
  const Home = () => {
    const {notesList,filterNotes, loading} = useSelector((state)=>state.notes)
    
    return (  
      <>
        <Filter />
        {
          notesList.length === 0 ? <div>No notes available</div> : 
          <>
          {
              loading ? <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "80vh" }}>
              <Loader />
            </div> : <>
              <NoteCardContainer notes={filterNotes || notesList}/>
            </>
          }
          </>

        }
      </>
    )
  }

  export default Home
