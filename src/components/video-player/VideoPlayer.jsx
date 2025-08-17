import React, { useRef } from 'react'
import './viseoplayer.css'
import video from '../images/video.mp4'
const VideoPlayer = ({playState, setPlayState}) => {
   const player =  useRef(null);
   const closePlayer = (e)=>{
      if(e.target === player.current){
        setPlayState(false)
      }
   }
  return (
    <div className={`video-player ${playState?"":"hide"}`} ref={player} onClick={closePlayer}>
      <video src={video} autoPlay controls></video>
    </div>
  )
}

export default VideoPlayer
