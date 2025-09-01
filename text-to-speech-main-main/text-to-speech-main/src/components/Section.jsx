import { useState } from 'react';
import "../App.css";

const Section = ({ text, setText, convertTextToSpeech }) => {
  const [isConverting, setIsConverting] = useState(false); // State to handle button text/status

  const handleConvert = async () => {
    setIsConverting(true); // Set converting state to true
    await convertTextToSpeech(); // Call the provided conversion function
    setIsConverting(false); // Reset converting state to false
  };

  return (
    <div className="section-container">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text here..."
      />
      <button
        className="btn-convert"
        onClick={handleConvert}
        disabled={isConverting} // Disable button during conversion
      >
        {isConverting ? "Converting..." : "Convert to Speech"} {/* Dynamic text */}
      </button>
    </div>
  );
};

export default Section;
