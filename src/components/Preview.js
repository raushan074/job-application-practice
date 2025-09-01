import React from "react";

const Preview = ({data,setData,setView}) => {

  const handleClear =() =>{
        setData({});
        setView("JobApplication")
  }

  const  handleSubmit =() =>{
    
      setView("Success");

  }
  return (
    <div data-testid="preview">
      <h2>Preview Your Application</h2>
      <p data-testid="preview-name">
        <strong>Name:</strong> {data.name}
      </p>
      <p data-testid="preview-email">
        <strong>Email:</strong> {data.email}
      </p>
      <p data-testid="preview-experience">
        <strong>Experience:</strong> {data.experience} years
      </p>
      <button data-testid="clear-button" type="button" onClick={handleClear}>Clear</button>
      <button data-testid="submit-button" onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default Preview;
