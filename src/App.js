import React, { useState } from "react";
import "./App.css";

function App() {
  const [image, setImage] = useState("");
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const generateMeme = async () => {
    setLoading(true);

    try {
      const response = await fetch("https://meme-api.com/gimme");
      const data = await response.json();

      setImage(data.url);
      setTitle(data.title);
    } catch (error) {
      console.log(error);
    }

    setLoading(false);
  };

  const downloadImage = () => {
    const link = document.createElement("a");
    link.href = image;
    link.download = "meme.png";
    link.click();
  };

  return (
    <div className="app">

      <div className="card">

        <h1>Meme Generator</h1>
        <p>Click the button to generate a random meme</p>

        <button className="generateBtn" onClick={generateMeme}>
          Generate Meme
        </button>

        {loading && <div className="loader"></div>}

        {image && !loading && (
          <div className="imageContainer">
            <h3>{title}</h3>

            <img src={image} alt="meme" />

            <button className="downloadBtn" onClick={downloadImage}>
              Download Meme
            </button>
          </div>
        )}

      </div>

    </div>
  );
}

export default App;