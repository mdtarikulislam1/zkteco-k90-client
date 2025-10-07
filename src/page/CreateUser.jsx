import React from "react";

// "name":"MD Saddam",
// "password":"12345",
// "role":0,
// "cardno":0

export default function CreateUser() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="bg-white shadow p-4 rounded-lg">
         <h2 className="text-center text-2xl py-4 font-bold">Create user Form</h2>
        <form className="grid grid-cols-1 md:grid-cols-2 space-x-5 space-y-1">
           
          <div className="form-div">
            <label className="form-label" htmlFor="username">User Name</label>
            <input  className="form-input"  type="text" />
          </div>
          <div className="form-div">
            <label className="form-label" htmlFor="password">Password</label>
            <input className="form-input"  type="password"  pattern="\d*" placeholder="Enter Your password"/>
          </div >
          <div className="form-div">
            <label className="form-label" htmlFor="role">Role</label>
            <input className="form-input"  type="text" />
          </div>
          <div className="form-div">
            <label className="form-label" htmlFor="cardno">Cardno</label>
            <input className="form-input"  type="text" />
          </div>
        </form>
      </div>
    </div>
  );
}
