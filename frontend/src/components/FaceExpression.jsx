import { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import axios from "axios";

export default function FaceExpression({ setSongs }) {
    const videoRef = useRef(null);
    const [expression, setExpression] = useState("");

    // Load face-api.js models
    const loadModels = async () => {
        const MODEL_URL = "/models"; // put models in /public/models
        await Promise.all([
            faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
            faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
        ]);
        startVideo();
    };

    // Start webcam
    const startVideo = () => {
        navigator.mediaDevices
            .getUserMedia({ video: {} })
            .then((stream) => {
                videoRef.current.srcObject = stream;
            })
            .catch((err) => console.error("Error accessing webcam: ", err));
    };

    // Detect expression
    const detectExpression = async () => {
        if (videoRef.current && faceapi.nets.faceExpressionNet.isLoaded) {
            const detections = await faceapi
                .detectSingleFace(
                    videoRef.current,
                    new faceapi.TinyFaceDetectorOptions()
                )
                .withFaceExpressions();

            if (detections) {
                const sorted = Object.entries(detections.expressions).sort(
                    (a, b) => b[1] - a[1]
                );
                const faceExpression = sorted[0][0]
                setExpression(faceExpression);

                // get http://localhost:3000/songs?mood=sad
                axios.get(`http://localhost:3000/songs?mood=${faceExpression}`)
                .then((response) => {
                    setSongs(response.data.songs)
                })
                .catch((error) => console.log("Error Fetching the Data!" + error))
            } else {
                setExpression("face Not Found!");
            }
        }
    };

    useEffect(() => {
        loadModels();
    }, []);

    return (
        <div className="flex items-center gap-15 py-10">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Find Your Mood's Soundtrack</h1>
                <video
                    className="w-[24rem] aspect-[16/10] object-cover rounded-lg mt-6"
                    ref={videoRef}
                    autoPlay
                    muted
                />
            </div>

            <div>
                <h3 className="text-xl font-bold">
                    {expression
                        ? expression.slice(0, 1).toUpperCase() +
                        expression.slice(1, expression.length)
                        : "Tune Into Yourself"}
                </h3>
                <p className="w-[80%] mt-1">
                    Let us analyze your current mood to create a personalized playlist that's perfect for you right now.
                </p>
                <button
                    onClick={detectExpression}
                    className="cursor-pointer px-4 py-1.5 bg-blue-700 text-white rounded-md mt-4"
                >
                    Analyze My Mood
                </button>
            </div>

            {/* <h2 className="mt-4 text-lg">{ expression && `Detected Expression: ${expression}` }</h2> */}
        </div>
    );
}
