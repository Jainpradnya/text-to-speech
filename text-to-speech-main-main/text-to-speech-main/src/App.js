import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Section from './components/Section';
import AudioPlayer from './components/AudioPlayer';
import AWS from 'aws-sdk';

// If you're using credentials in the frontend (not recommended), ensure you're using .env correctly
AWS.config.update({
  accessKeyId: process.env.REACT_APP_CLIENTID,
  secretAccessKey: process.env.REACT_APP_SECRETKEY,
  region: process.env.REACT_APP_REGION
});

const polly = new AWS.Polly();

function App() {
  const [text, setText] = useState('');
  const [audioFile, setAudioFile] = useState(null);

  const convertTextToSpeech = () => {
    polly.synthesizeSpeech({
      Text: text,
      OutputFormat: 'mp3',
      VoiceId: 'Salli',
    }, (error, data) => {
      if (error) {
        console.error(error);
      } else {
        // Use the AudioStream as a Blob for the audio player
        setAudioFile(new Blob([data.AudioStream], { type: 'audio/mpeg' }));
      }
    });
  };

  return (
    <>
      <div className="container">
        <Header />
        <Section text={text} setText={setText} convertTextToSpeech={convertTextToSpeech} />
      </div>
      <AudioPlayer audioFile={audioFile} />
    </>
  );
}

export default App;
