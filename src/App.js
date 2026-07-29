import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css';
import Navbar from './Components/Navbar';
import TextForm from './Components/TextForm';
import React, { useState } from 'react';
import Alert from './Components/Alert';
import About from './Components/About';


function App() {
  const [mode, setMode] = useState('light');
  const [alert, setAlert] = useState(null);
  
  const showAlert = (message, type)=>{
   setAlert({
     msg: message,
     type: type
   })
   setTimeout(()=>{
      setAlert(null);
   }, 1500);
  }
 
  

  const toggleMode = ()=>{
    if(mode === 'light'){
      setMode('dark');
      document.body.style.backgroundColor = '#042743';
      showAlert("Dark mode has been enabled", "success");
    }
    else{
        setMode('light');
        document.body.style.backgroundColor = 'white';
        showAlert("Light mode has been enabled", "success");
    }
  }
  return (
  <BrowserRouter>
    <Navbar
      title="TextUtils"
      aboutText="About"
      mode={mode}
      toggleMode={toggleMode}
    />

    <Alert alert={alert} />

    <div className="container my-3">
      <Routes>
        <Route
          path="/"
          element={
            <TextForm
              showAlert={showAlert}
              heading="Try TextUtils-word counter, character counter, remove extra spaces"
              mode={mode}
            />
          }
        />

        <Route path="/about" element={<About mode={mode} />} />
      </Routes>
    </div>
  </BrowserRouter>
);
}

  export default App;


