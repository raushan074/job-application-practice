import React, { useState } from "react";
import "./App.css";
import "h8k-components";
import JobApplicationForm from "./components/JobApplicationForm";
import Preview from "./components/Preview";
import SuccessMessage from "./components/SuccessMessage";

const title = "Job Application Portal";

const App = () => {

  const [data,setData]=useState({})
  const [view,setView]=useState("JobApplication")

  return (
    <div className="App pt-30 ma-auto" data-testid="app">
      <h8k-navbar header={title}></h8k-navbar>
      { view==='JobApplication' &&  < JobApplicationForm  data={data} setData={setData} setView={setView}  />}
      { view==='Preview' && <Preview  data={data} setData={setData}  setView={setView}/>}
       { view=='Success' &&  <SuccessMessage setView={setView}  />} 
    </div>
  );
};

export default App;
