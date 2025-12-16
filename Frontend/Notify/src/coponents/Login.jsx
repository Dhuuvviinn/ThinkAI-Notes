// import React from 'react'
import { useState } from "react";
import { MdPerson2 } from "react-icons/md";
import { MdLockPerson } from "react-icons/md";
import { RiLoginBoxFill } from "react-icons/ri";
import { FcGoogle } from "react-icons/fc";
import "./Login.css"
import { useDispatch, useSelector } from "react-redux";
import { loginCase } from "../reduxSystem/ReduxSlices";
import { Link } from "react-router-dom";
import Loader from "../pages/Loader";
import { toast } from "react-toastify";
const Login = () => {
    const {loading} = useSelector((state)=>state.login)
    const [formValeue, setFormValue] = useState({
        username: "",
        password: ""
    });
    const dispatch = useDispatch();

    const handleSubmit = (e) => {   
        e.preventDefault()
        dispatch(loginCase({
            email: formValeue.username,
            password: formValeue.password
        })).unwrap().then((data)=>{
            console.log("Login successful:",data); 
            toast.success(data.message || "Login Successful"); 
        })
    };
        
    return (
        <>
            <div className='container' style={{ width: "500px", marginTop: "100px" }}>

                <div className="col d-flex flex-column gap-2 border p-4 rounded" style={{ boxShadow: "0 0 10px rgba(0,0,0,0.1)" }}>
                    <div className="logo text-center mb-4">
                        <h2 className="">LOGIN</h2>
                        <hr />
                    </div>
                    {/* UserName Input */}
                    <div className="row align-items-center justify-content-center ">
                        <div className="col-1">

                            <MdPerson2 size={35} style={{ display: "block", margin: "auto" }} />
                        </div>
                        <div className="col-11">

                            <input type="text" className="form-control mt-2" placeholder="Username" aria-label="First name" onChange={(e)=>setFormValue({...formValeue,username:e.target.value})}/>
                        </div>
                    </div>
                    {/* Password Input */}
                    <div className="col">
                        <div className="row align-items-center justify-content-center" >
                            <div className="col-1">

                                <MdLockPerson size={35} style={{ display: "block", margin: "auto" }} />
                            </div>
                            <div className="col-11">

                                <input type="password" className="form-control mt-2" placeholder="Password" aria-label="Password"  onChange={(e)=>setFormValue({...formValeue,password:e.target.value})}/>
                            </div>
                        </div>
                    </div>
                    <div className="col m-1">
                        <button type="submit" onClick={handleSubmit} className="login-css w-100 d-flex align-items-center justify-content-center gap-2 "  ><RiLoginBoxFill size={20}/>{loading ? <Loader /> : <span className="fs-5  p-0">Login</span>}</button>   
                    </div>
                     <div className="google-Login">
                        <button className="google-Login button border-1 w-100 d-flex align-items-center justify-content-center gap-2">
                            <FcGoogle size={25}/>
                            <span className="fs-6">Login with Google</span>
                        </button>
                    </div>
                    <div className="row mt-3">
                        <p className="text-center">Don't have an account? <Link to="/signup " style={{ textDecoration: "none" }}>Sign Up</Link></p>    
                        <p className="text-center">Forgot <a href="#" style={{ textDecoration: "none" }}>Password?</a></p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Login
