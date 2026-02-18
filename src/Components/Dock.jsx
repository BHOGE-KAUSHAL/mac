import React from 'react'
import "./dock.scss"
const Dock = ({windowsState, setWindowsState}) => {
  return (
    
        <footer  className='Dock' >
          <div 
          onClick={()=> { setWindowsState(state =>({...state, github: true}))} }
          className='icon github'><img src="/github.svg" alt="" /></div>

          <div  onClick={()=> { setWindowsState(state =>({...state, note: true}))} } className='icon note'><img src="/note.svg" alt="" /></div>

          <div  onClick={()=> { setWindowsState(state =>({...state, resume: true}))} } className='icon pdf'><img src="/pdf.svg" alt="" /></div>
          
          <div onClick={()=>{window.open("https://calendar.google.com/calendar/u/0/r")}}
           className='icon calender'><img src="/calender.svg" alt="" /></div>

          <div  onClick={()=> { setWindowsState(state =>({...state, spotify: true}))} } className='icon spotify'><img src="/spotify.svg" alt="" /></div>

          <div onClick={()=>{window.open("mailto:kb@gmail.com","_blank")}} className='icon mail'><img src="/mail.svg" alt="" /></div>

          <div onClick={()=>{window.open("https://www.linkedin.com/in/kaushal-bhoge-51204825a/","_blank")}} className='icon link'><img src="/link.svg" alt="" /></div>

          <div  onClick={()=> { setWindowsState(state =>({...state, cli: true}))} } className='icon cli'><img src="/cli.svg" alt="" /></div>
        </footer>

  )
}

export default Dock