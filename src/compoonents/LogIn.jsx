import axios from "axios";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice.js";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";

const LogIn = () => {
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();



  const handleLogin = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/login",
        {
          emailId,
          password,
        },
        { withCredentials: true }
      );
      dispatch(addUser(res.data));
      return navigate("/feed");
    } catch (err) {
      setError(err?.response?.data || "Something went wrong!!!");
      // console.log(err);
    }
  };

  const handleSignup = async () => {

    try{
      const res = await axios.post(BASE_URL+"/signup", {firstName, lastName, emailId, password}, { withCredentials: true });

      console.log(res.data);
      dispatch(addUser(res.data));
      return navigate("/profile");

    }catch(err){
      setError(err?.response?.data || "Something went wrong!!!");
    }
  }

  

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="card card-border bg-base-200 w-96 flex-col items-center">
        <div className="card-body">
          <h2 className="card-title flex justify-center text-2xl font-bold text-gray-400">
            {isLogin ? "Login" : "SignUp"}
          </h2>
          {isLogin ? (
            <div className=" ">
              <label htmlFor="" className="flex my-2 text-gray-400">
                Email ID
              </label>
              <input
                type="text"
                value={emailId}
                onChange={(e) => setEmailId(e.target.value)}
                className="border-1 border-gray-500 h-[50px] w-[300px] rounded-md "
              />

              <label
                htmlFor=""
                className="flex my-2 bg-transparent text-gray-400"
              >
                Password
              </label>
              <input
                type="text"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border-1 border-gray-500 h-[50px] w-[300px] rounded-md"
              />

              <div className="text-red-500 font-semibold my-2">{error}</div>
            </div>
          ) : (
            <div className=" ">
              <label htmlFor="" className="flex my-2 text-gray-400">
                FirstName
              </label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="border-1 border-gray-500 h-[50px] w-[300px] rounded-md pl-2"
              />

              <label
                htmlFor=""
                className="flex my-2 bg-transparent text-gray-400"
              >
                LastName
              </label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="border-1 border-gray-500 h-[50px] w-[300px] rounded-md pl-2"
              />
              <label htmlFor="" className="flex my-2 text-gray-400">
                Email ID
              </label>
              <input
                type="text"
                value={emailId}
                onChange={(e) => setEmailId(e.target.value)}
                className="border-1 border-gray-500 h-[50px] w-[300px] rounded-md pl-2"
              />

              <label
                htmlFor=""
                className="flex my-2 bg-transparent text-gray-400"
              >
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border-1 border-gray-500 h-[50px] w-[300px] rounded-md pl-2"
              />

              <div className="text-red-500 font-semibold my-2">{error}</div>
            </div>
          )}
          <div>
            <p className="cursor-pointer underline text-blue-500 hover:text-blue-700" onClick={() => setIsLogin((value) => !value)}>
              {isLogin 
              ? "New User? SignUp." 
              : "Existing User? LogIn."}
            </p>
          </div>

          <div className="card-actions justify-center">
            <button className="btn btn-primary my-3 " onClick={isLogin ? handleLogin : handleSignup}>
             
              {isLogin ? "Login" : "Signup"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogIn;
