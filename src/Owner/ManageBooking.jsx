import { useEffect, useState } from "react"
import apiServices from "../Apiservices/apiServices"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"

export default function ManageBooking() {
    const [bookingData, setBookingData] = useState([])
    const nav = useNavigate()
    useEffect(() => {
        let data = {
            ownerId: sessionStorage.getItem("ownerId")
        }
        apiServices.getallBookingdata(data)
            .then((res) => {
                setBookingData(res.data.data)
                console.log("booking data is:", res.data.data)
            })
            .catch((err) => {
                toast.error(err.message)
                console.log(err)
            })

    }, [])
    const updateStatus = (id, status) => {
            let data = {
                _id: id,
                status: status
            }
            apiServices.updateBookingStatus(data)
                .then((res) => {
                    if (res.data.success == true) {
                        toast.success(res.data.message)
                        if(status=="Approved"){
                            nav("/owner/approved")
                        }
                        if(status=="Rejected"){
                            nav("/owner/rejected")
                        }
                        
                    }
                    else {
                        toast.error(res.data.message)
                    }
                })
                .catch((err) => {
                    toast.error("SOMETHING WENT WRONG")
                    console.log(err.message)
                })
    
    
    
        }
    const filteredBooking = bookingData.filter((el) => {
        return el.status == "Pending"
    })

    return (
        <>
            <div className="container-fluid page-header">
                <h1 className="display-3 text-uppercase text-white mb-3">Track Booking</h1>
                <div className="d-inline-flex text-white">
                    <h6 className="text-uppercase m-0">
                        <a className="text-white" href="">
                            Dashboard
                        </a>
                    </h6>
                    <h6 className="text-body m-0 px-3">/</h6>
                    <h6 className="text-uppercase text-body m-0">Track Booking</h6>
                </div>
            </div>
            {/* Page Header Start */}
            {/* Contact Start */}
            <div className="container-fluid py-5">
                <div className="container pt-5 pb-3">
                    <h1 className="display-4 text-uppercase text-center mb-5">Track Booking</h1>
                    <div className="row">
                        <div className="col-lg-12 mx-auto mb-2">
                            <div className="table table-responsive">
                                <table className="table table-bordered">
                                    <thead>
                                        <tr>
                                            <th scope="col">Sr No. </th>
                                            <th scope="col">Owner Name</th>
                                            <th scope="col">Vehicle Name</th>
                                            <th scope="col">Starting Date</th>
                                            <th scope="col">Ending Date</th>
                                            <th scope="col">Status</th>
                                            <th scope="col">Action</th>

                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            filteredBooking.map((el, index) => (
                                                <>
                                                    <tr>
                                                        <th scope="row">{index + 1}</th>
                                                        <td>{el.ownerId?.name}</td>
                                                        <td>{el.vehicleId?.vehicleName}</td>
                                                        <td>{el.startDate}</td>
                                                        <td>{el.endDate}</td>
                                                        <td>{el.status}</td>
                                                        <td>
                                                            <button className="btn btn-success" onClick={() => { updateStatus(el._id, "Approved") }}>Approve</button>
                                                            <button className="btn btn-danger ml-2" onClick={() => { updateStatus(el._id, "Rejected") }}>Reject</button>
                                                        </td>


                                                    </tr>
                                                </>
                                            ))
                                        }
                                    </tbody>
                                </table>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            {/* Contact End */}
            {/* Vendor Start */}

        </>
    )
}