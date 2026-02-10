import React from "react";
import ReactDOM from "react-dom/client";

import "../styles/index.css"; 

import SecondsCounter from "./SecondsCounter.jsx";

let counter = 0;
const root = ReactDOM.createRoot(document.querySelector('#root'));


setInterval(() => {
    
    console.log("El contador va en: ", counter);

    root.render(
        <React.StrictMode>
            <SecondsCounter seconds={counter} />
        </React.StrictMode>
    );
    counter++;
}, 1000);