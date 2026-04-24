import { useState } from "react"
import apiServices from "../Apiservices/apiServices";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Login(){
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const nav = useNavigate()

     const userLogin = (e) => {
      e.preventDefault();
     
      let data = {
        email: email,
        password: password,
      };
        
        apiServices.login(data)
        .then((res) => {
          if (res.data.success) {
            
            sessionStorage.setItem("token", res.data.token);
            console.log("tokenn is:",sessionStorage.getItem("token"))
            sessionStorage.setItem("name", res.data.data.name);
            sessionStorage.setItem("userId", res.data.data._id);
            sessionStorage.setItem("userType", res.data.data.userType);
            sessionStorage.setItem("status",res.data.data.status)

            if (res.data.data.userType === 1) {
              toast.success(res.data.message, { position: 'top-center' });
              setTimeout(() => {
                nav("/admin");
              }, 1000);
            } else if (res.data.data.userType === 2) {
              
                sessionStorage.setItem("ownerId", res.data.data.ownerId);
               
                toast.success(res.data.message, { position: 'top-center' });
                setTimeout(() => {
                  nav("/owner");
                }, 1000);
              
              
            } else if (res.data.data.userType === 3) {

              sessionStorage.setItem("customerId", res.data.data.customerId);
               toast.success(res.data.message, { position: 'top-center' });
               setTimeout(() => {
                 nav("/");
               }, 1000);
             
            }
          } else {
            toast.error(res.data.message, { position: 'top-center' });
          }
        })
        .catch((err) => {
          toast.error(err.message, { position: 'top-center' });
          
        });
        
    };
    return(
        <>
    {/* Page Header Start */}
                <div className="container-fluid page-header">
                    <h1 className="display-3 text-uppercase text-white mb-3">Login</h1>
                    <div className="d-inline-flex text-white">
                        <h6 className="text-uppercase m-0">
                            <a className="text-white" href="">
                                Home
                            </a>
                        </h6>
                        <h6 className="text-body m-0 px-3">/</h6>
                        <h6 className="text-uppercase text-body m-0">Login</h6>
                    </div>
                </div>
                {/* Page Header Start */}
                {/* Contact Start */}
                <div className="container-fluid py-5">
                    <div className="container pt-5 pb-3">
                        <h1 className="display-4 text-uppercase text-center mb-5">Login</h1>
                        <div className="row">
                            <div className="col-lg-7 mx-auto mb-2">
                                <div className="contact-form bg-light mb-4" style={{ padding: 30 }}>
                                    <form onSubmit={userLogin}>
                                        <div className="row">
                                           
                                            <div className="col-12 form-group">
                                                <input
                                                    type="email"
                                                    className="form-control p-4"
                                                    placeholder="Your Email"
                                                    required="required"
                                                    value={email}
                                                    onChange={(e)=>{setEmail(e.target.value)}}
                                                />
                                            </div>
                                        </div>
                                        <div className="form-group">
                                            <input
                                                type="password"
                                                className="form-control p-4"
                                                placeholder="Password"
                                                required="required"
                                                value={password}
                                                onChange={(e)=>{setPassword(e.target.value)}}
                                            />
                                        </div>
                                        
                                        <div>
                                            <button className="btn btn-primary py-3 px-5" type="submit">
                                                Login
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