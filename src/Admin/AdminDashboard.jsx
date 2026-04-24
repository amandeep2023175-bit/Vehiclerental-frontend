import { useEffect, useState } from "react";
import apiServices from "../Apiservices/apiServices";
import { toast } from "react-toastify";

export default function AdminDashboard() {
    const [categoryData, setCategoryData] = useState([]);
    const [vehicleData, setVehiclesData] = useState([]);
    const [ownerData, setOwnerData] = useState([]);
    const [queriesData, setQueriesData] = useState([]);

    useEffect(() => {
        apiServices.getCategorydata()
            .then((res) => {
                setCategoryData(res.data.data.length)
            })
            .catch((err) => {
                toast.error(err.message)
                console.log(err)
            })
    }, [])

    useEffect(() => {
        apiServices.getVehiclesData()
            .then((res) => {
                setVehiclesData(res.data.data.length)
            })
            .catch((err) => {
                toast.error(err.message)
                console.log(err)
            })
    }, [])

    useEffect(() => {
        apiServices.getownerdata()
            .then((res) => {
                setOwnerData(res.data.data.length)
            })
            .catch((err) => {
                toast.error(err.message)
                console.log(err)
            })
    }, [])

    useEffect(() => {
        apiServices.getQueriesData()
            .then((res) => {
                setQueriesData(res.data.data.length)
            })
            .catch((err) => {
                toast.error(err.message)
                console.log(err)
            })
    }, [])

    return (
        <>
            {/* Page Header Start */}
            <div className="container-fluid page-header">
                <h1 className="display-3 text-uppercase text-white mb-3">Admin Dashboard</h1>
                <div className="d-inline-flex text-white">
                    <h6 className="text-uppercase m-0">
                        <a className="text-white" href="">
                            Home
                        </a>
                    </h6>
                    <h6 className="text-body m-0 px-3">/</h6>
                    <h6 className="text-uppercase text-body m-0">Admin Dashboard</h6>
                </div>
            </div>
            {/* Page Header Start */}
            {/* About Start */}
            <div className="container-fluid py-5">
                <div className="container pt-5 pb-3">


                    <div className="row mt-3 justify-content-center">
                        <div className="col-lg-4 mb-2">
                            <div
                                className="d-flex align-items-center bg-secondary p-4 mb-4"
                                style={{ height: 150 }}
                            >
                                <i className="bi bi-grid-3x3-gap text primary display-4 me"></i>
                                <h4 className="text-uppercase m-0 text-light">Total Categories : {categoryData} </h4>
                            </div>
                        </div>
                        <div className="col-lg-4 mb-2">
                            <div
                                className="d-flex align-items-center bg-secondary  p-4 mb-4"
                                style={{ height: 150 }}
                            >
                                <i className="bi bi-car-front text-success display-4 me"></i>
                                <h4 className="text-uppercase text-white m-0">Total Vehicles : {vehicleData} </h4>
                            </div>
                        </div>

                    </div>

                </div>
                <div className="container pt-5 pb-3">


                    <div className="row mt-3 justify-content-center">
                        <div className="col-lg-4 mb-2">
                            <div
                                className="d-flex align-items-center bg-secondary p-4 mb-4"
                                style={{ height: 150 }}
                            >
                                <i className="bi bi-people text-warning display-4 me-3"></i>
                                <h4 className="text-uppercase text-white m-0">Total Owners : {ownerData} </h4>
                            </div>
                        </div>
                        <div className="col-lg-4 mb-2">
                            <div
                                className="d-flex align-items-center bg-secondary p-4 mb-4"
                                style={{ height: 150 }}
                            >
                                <i className="bi bi-chat-dots text-danger display-4 me"></i>
                                <h4 className="text-uppercase text-white m-0">Total Queries : {queriesData} </h4>
                            </div>
                        </div>

                    </div>

                </div>
            </div>
            {/* About End */}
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