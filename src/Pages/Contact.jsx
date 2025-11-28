import React from 'react'
import "../CSS/Contact.css"
const contact = () => {
  return (
    <div>
         <form>
  <div className="mb-3" >
     <label for="firstname" className="form-label">first name</label>
    <input type="text" className="form-control" id="firstname" />
       <label for="lastname" className="form-label">last name</label>
    <input type="text" className="form-control" id="lastname" />
    <label for="exampleInputEmail1" className="form-label">Email address</label>
    <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"/>
    <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
  </div>
  <div className="mb-3">
    <label for="contact" className="form-label">contact</label>
    <input type="tel" className="form-control" id="exampleInputPassword1" />
  </div>
  <div className="mb-3 form-check">
    <input type="checkbox" className="form-check-input" id="exampleCheck1"/>
    <label className="form-check-label" for="exampleCheck1">Check me out</label>
  </div>
  <button type="submit" className="btn btn-primary">Submit</button>
</form>
    </div>
  )
}

export default contact
