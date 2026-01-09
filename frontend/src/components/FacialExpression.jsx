import React, { useEffect, useRef } from 'react';
import * as faceapi from 'face-api.js';
import './FacialExpression.css'
import axios from 'axios';
export default function FacialExpression({setSongs}) {
  const videoRef = useRef();
  const loadModels = async () => {
      const MODEL_URL = '/models';
      await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
      await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
    };
    const startVideo = () => {
      navigator.mediaDevices.getUserMedia({ video: true })
        .then((stream) => {
          videoRef.current.srcObject = stream;
        })
        .catch((err) => console.error("Error accessing webcam: ", err));
    };
    async function detectmood(){
        const detections = await faceapi
          .detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions())
          .withFaceExpressions();
        if(!detections || detections.length == 0){
            console.log("No face detected");
            return;
        }
        let mostProbExp = 0 ; 
        let _expression = "";
        for(const expression of Object.keys(detections[0].expressions)){
            if(detections[0].expressions[expression] > mostProbExp ){
                mostProbExp = detections[0].expressions[expression]
                _expression = expression
            }
        }
        console.log(_expression);
        axios.get(`http://localhost:3000/songs?mood=${_expression}`).then(response =>{
          console.log(response.data)
          setSongs(response.data.song)
        })
        
    }
  useEffect(() => {
    loadModels().then(startVideo);
  }, []);
  return (
    <div className='style-box'>
      <video
        ref={videoRef}
        autoPlay
        muted
        className='video-box'
      />
      <button onClick={detectmood}>Detect</button>
</div>
);
}
