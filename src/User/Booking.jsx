import { useEffect, useState } from "react"
import apiServices from "../Apiservices/apiServices";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";

export default function Booking() {
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [ownerId, setOwnerId] = useState("");
    

    const nav = useNavigate()

    const params = useParams();
    const id = params.id
     
    useEffect(()=>{
     let data={
        _id:id
        
     }
     apiServices.getsingleVehicleData(data)
     .then((res)=>{
        setOwnerId(res.data.data.ownerId)
        
     })
    },[])

     const Booking =(e)=>{
            e.preventDefault();
          const customerId=sessionStorage.getItem("customerId")
          if(!customerId){
            return toast.error("You need to login")
          }
            let data = {
             vehicleId:id,
             ownerId:ownerId,
             customerId:sessionStorage.getItem("customerId"),
             startDate:startDate,
             endDate:endDate
            }
    
            apiServices.Booking(data)
            .then((res)=>{
                if(res.data.success==true){
                    toast.success(res.data.message)
                    setTimeout(() => {
                       nav("/trackbooking") 
                    }, 500);
                }
                else{
                    toast.error(res.data.message)
                }
            })
            .catch((err)=>{
                toast.error("SOMETHING WENT WRONG")
                console.log(err)
            })
        }

    return (
        <>
            {/* Page Header Start */}
            <div className="container-fluid page-header">
                <h1 className="display-3 text-uppercase text-white mb-3">Booking</h1>
                <div className="d-inline-flex text-white">
                    <h6 className="text-uppercase m-0">
                        <a className="text-white" href="">
                            Dashboard
                        </a>
                    </h6>
                    <h6 className="text-body m-0 px-3">/</h6>
                    <h6 className="text-uppercase text-body m-0">Booking</h6>
                </div>
            </div>
            {/* Page Header Start */}
            {/* Contact Start */}
            <div className="container-fluid py-5">
                <div className="container pt-5 pb-3">
                    <h1 className="display-4 text-uppercase text-center mb-5">Booking</h1>
                    <div className="row">
                        <div className="col-lg-7 mx-auto mb-2">
                            <div className="contact-form bg-light mb-4" style={{ padding: 30 }}>
                                <form onSubmit={Booking}>
                                    <div className="row">

                                       <label>start Date</label> 
                                       <div className="col-12 mt-3 form-group">
                                            <input
                                                type="date"
                                                className="form-control py-3 px-4"
                                                placeholder="Start Date"
                                                required
                                                value={startDate}
                                                onChange={(e) => setStartDate(e.target.value)}
                                            />
                                        </div>
                                        <label>End Date</label> 
                                          <div className="col-12 mt-3 form-group">
                                            <input
                                                type="date"
                                                className="form-control py-3 px-4"
                                                placeholder="End Date"                                       
                                                required
                                                value={endDate}
                                                onChange={(e) => setEndDate(e.target.value)}
                                            />
                                        </div>

                                        <button className="btn btn-primary py-3 px-5" type="submit">
                                            Book Now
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