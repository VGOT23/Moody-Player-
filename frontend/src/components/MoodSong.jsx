import React, { useState } from 'react'
import './MoodSong.css'
    const  MoodSong = ({Songs})=> {
    return (
        <div className='mood-song'>
            <h2>Recommended Songs</h2>
            {Songs.map((song,index)=>(
            <div className='inside-box' key = {index}>
                <div className="title">
                    <h3>{song.title}</h3>
                    <h3>{song.artist}</h3>
                </div>
                <div className="play-pause-btn">
                    <audio src={song.audio} controls></audio>
                    <i className="ri-play-circle-fill"></i>
                    <i className="ri-pause-line"></i>
                </div>
            </div>
        ))}
        </div>
    )
    }

    export default MoodSong