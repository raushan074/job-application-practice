import React, { useEffect, useState } from "react";

const JobApplicationForm = ({data,setData, setView}) => {
   
      const [name, setName]=useState("")
      const [email,setEmail]=useState("")
      const [experience,setExperience]=useState("");

      const [error,setError]=useState({
        name:"Name is required",
        email:"Enter a valid email address.",
        experience:"Experience must be a positive number."
      })

       const validate =() =>{
          
        const newError={};

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const nameRegex = /^[A-Za-z\s]+$/;


            if(!name.trim () || !nameRegex.test(name)){
                 newError.name="Name is required."       
            }
             if(!email.trim()  || !emailRegex.test(email)){
                newError.email="Enter a valid email address."
            }
            if(!experience.trim() || Number(experience) <0){
                 newError.experience="Experience must be a positive number."
            }

          setError(newError);

          return Object.keys(newError).length===0;
            
       }

  

       const handleSubmit  =(e)=>{

          e.preventDefault();

          if(validate()){
               
            setView('Preview');
            setData({
              name,
              email,
              experience
            })

            setName('');
            setEmail('');
            setExperience('');

            setError({})
                  
          }

              
       }

      //  useEffect ( ()=>{
      //     validate();
      //  },[])

       const handleReset =(e)=>{

        e.preventDefault();

        console.log("reset button clicked")
            setError({});
            setName('');
            setEmail('');
            setExperience('');
       }

  return (
    <form  onSubmit={handleSubmit} data-testid="job-application-form" className="layout-column ml-auto">
      <h2 className="ma-auto pa-20">Provide your details</h2>
      <div>
        <label className="font-weight-bold">
          Name:
          <input
            data-testid="input-name"
            type="text"
            name="name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
            className="pa-10 ml-120"
          />
        </label>
        {error.name && <p style={{color:"red"}} data-testid="error-name" className="error">
             {error.name}
        </p>}
      </div>
      <div>
        <label className="font-weight-bold">
          Email:
          <input
            data-testid="input-email"
            type="email"
            name="email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            className="pa-10 ml-120"
          />
        </label>
        {error.email && <p style={{color:"red"}} data-testid="error-email" className="error">
         {error.email}
        </p>}
      </div>
      <div>
        <label className="font-weight-bold">
          Experience (years):
          <input
            data-testid="input-experience"
            type="text"
            name="experience"
            value={experience}
            onChange={(e)=>setExperience(e.target.value)}
            className="pa-10 ml-20"
          />
        </label>
       { error.experience && <p  style ={{color:"red"}}data-testid="error-experience" className="error">
           {error.experience}
        </p>}
      </div>
      <div className="ml-100">
        <button data-testid="preview-button" type="submit" className="mx-50" >
          Preview
        </button>
        <button  data-testid="reset-button" type="button" className="mx-50"c onClick={handleReset}>
          Reset
        </button>
      </div>
    </form>
  );
};

export default JobApplicationForm;
