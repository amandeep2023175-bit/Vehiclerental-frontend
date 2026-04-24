import { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiServices from "../Apiservices/apiServices";
import { toast } from "react-toastify";

export default function OwnerRegister(){
     const[name,setName]= useState("");
        const[email,setEmail]=useState("");
        const[password,setPassword]=useState("");
        const[contact,setContact]=useState("");
        const[address,setAddress]=useState("")
        const nav = useNavigate()
        const addOwner =(e)=>{
            e.preventDefault();
    
            let data = {
                name:name,
                email:email,
                password:password,
                contact:contact,
                address:address
            }
    
            apiServices.OwnerRegister(data)
            .then((res)=>{
                if(res.data.success==true){
                    toast.success(res.data.message)
                    setTimeout(() => {
                        nav("/login")
                    }, 500);
                }
            })
            .catch((err)=>{
                toast.error("SOMETHING WENT WRONG")
            })
        }
    return(
        <>
        {/* Page Header Start */}
                <div className="container-fluid page-header">
                    <h1 className="display-3 text-uppercase text-white mb-3">Owner Registeration</h1>
                    <div className="d-inline-flex text-white">
                        <h6 className="text-uppercase m-0">
                            <a className="text-white" href="/">
                                Home
                            </a>
                        </h6>
                        <h6 className="text-body m-0 px-3">/</h6>
                        <h6 className="text-uppercase text-body m-0">Owner Registeration</h6>
                    </div>
                </div>
                {/* Page Header Start */}
                {/* Contact Start */}
                <div className="container-fluid py-5">
                    <div className="container pt-5 pb-3">
                        <h1 className="display-4 text-uppercase text-center mb-5">Owner Registration</h1>
                        <div className="row">
                            <div className="col-lg-7 mx-auto mb-2">
                                <div className="contact-form bg-light mb-4" style={{ padding: 30 }}>
                                    <form onSubmit={addOwner}>
                                        <div className="row">
                                            <div className="col-12 form-group">
                                                <input
                                                    type="text"
                                                    className="form-control p-4"
                                                    placeholder="Your Name"
                                                    required="required"
                                                    value={name}onChange={(e)=>{setName(e.target.value)}}
                                                />
                                            </div>
                                            <div className="col-12 form-group">
                                                <input
                                                    type="email"
                                                    className="form-control p-4"
                                                    placeholder="Your Email"
                                                    required="required"
                                                    value={email}onChange={(e)=>{setEmail(e.target.value)}}
                                                />
                                            </div>
                                        </div>
                                        <div className="form-group">
                                            <input
                                                type="password"
                                                className="form-control p-4"
                                                placeholder="Password"
                                                required="required"
                                                value={password}onChange={(e)=>{setPassword(e.target.value)}}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <input
                                                type="text"
                                                className="form-control py-3 px-4"
                                                placeholder="Contact"
                                                required="required"
                                                value={contact}onChange={(e)=>{setContact(e.target.value)}}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <textarea
                                                rows={2}
                                                className="form-control py-3 px-4"
                                                placeholder="Address"
                                                required="required"
                                                value={address}onChange={(e)=>{setAddress(e.target.value)}}
                                            />
                                        </div>
                                        <div>
                                            <button className="btn btn-primary py-3 px-5" type="submit">
                                                Register
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                            
                        </div>
                    </div>
                </div>
                {/* Contact End */}
                {/* Vendor Start */}
                <div className="container-fluid py-5">
                    <div className="container py-5">
                        <div className="owl-carousel vendor-carousel">
                            <div className="bg-light p-4">
                                <img src="img/vendor-1.png" alt="" />
                            </div>
                            <div className="bg-light p-4">
                                <img src="img/vendor-2.png" alt="" />
                            </div>
                            <div className="bg-light p-4">
                                <img src="img/vendor-3.png" alt="" />
                            </div>
                            <div className="bg-light p-4">
                                <img src="img/vendor-4.png" alt="" />
                            </div>
                            <div className="bg-light p-4">
                                <img src="img/vendor-5.png" alt="" />
                            </div>
                            <div className="bg-light p-4">
                                <img src="img/vendor-6.png" alt="" />
                            </div>
                            <div className="bg-light p-4">
                                <img src="img/vendor-7.png" alt="" />
                            </div>
                            <div className="bg-light p-4">
                                <img src="img/vendor-8.png" alt="" />
                            </div>
                        </div>
                    </div>
                </div>
                {/* Vendor End */}
        </>
    )
}