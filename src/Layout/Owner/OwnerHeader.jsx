import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function OwnerHeader() {
    const [token, setToken] = useState(sessionStorage.getItem("token"));
    const status = sessionStorage.getItem("status")
    const nav = useNavigate();
    useEffect(() => {
        const interval = setInterval(() => {
            setToken(sessionStorage.getItem("token")); // Update token whenever it changes
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    console.log("Token in Header:", token);

    const logout = () => {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("name");
        sessionStorage.removeItem("userId");
        toast.success("Logout successfully")
        setTimeout(() => {
            nav('/login');
        }, 1000);
    }
    return (
        <>
            {/* Topbar Start */}
            <div className="container-fluid bg-dark py-3 px-lg-5 d-none d-lg-block">
                <div className="row">
                    <div className="col-md-6 text-center text-lg-left mb-2 mb-lg-0">
                        <div className="d-inline-flex align-items-center">
                            <a className="text-body pr-3" href="">
                                <i className="fa fa-phone-alt mr-2" />
                                +012 345 6789
                            </a>
                            <span className="text-body">|</span>
                            <a className="text-body px-3" href="">
                                <i className="fa fa-envelope mr-2" />
                                info@example.com
                            </a>
                        </div>
                    </div>
                    <div className="col-md-6 text-center text-lg-right">
                        <div className="d-inline-flex align-items-center">
                            <a className="text-body px-3" href="">
                                <i className="fab fa-facebook-f" />
                            </a>
                            <a className="text-body px-3" href="">
                                <i className="fab fa-twitter" />
                            </a>
                            <a className="text-body px-3" href="">
                                <i className="fab fa-linkedin-in" />
                            </a>
                            <a className="text-body px-3" href="">
                                <i className="fab fa-instagram" />
                            </a>
                            <a className="text-body pl-3" href="">
                                <i className="fab fa-youtube" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            {/* Topbar End */}
            {/* Navbar Start */}
            <div className="container-fluid position-relative nav-bar p-0 mb-2">
                <div className="position-relative px-lg-5" style={{ zIndex: 9 }}>
                    <nav className="navbar navbar-expand-lg bg-secondary navbar-dark py-3 py-lg-0 pl-3 pl-lg-5">
                        <a href="" className="navbar-brand">
                            <h1 className="text-uppercase text-primary mb-1">Royal Cars</h1>
                        </a>
                        <button
                            type="button"
                            className="navbar-toggler"
                            data-toggle="collapse"
                            data-target="#navbarCollapse"
                        >
                            <span className="navbar-toggler-icon" />
                        </button>
                        <div
                            className="collapse navbar-collapse justify-content-between px-3"
                            id="navbarCollapse"
                        >
                            <div className="navbar-nav ml-auto py-0">
                                <Link to={"/owner"} className="nav-item nav-link active">
                                    Dashboard
                                </Link>

                                <div className="nav-item dropdown">
                                    <Link
                                        to="#"
                                        className="nav-link dropdown-toggle"
                                        data-toggle="dropdown"
                                    >
                                        Vehicles
                                    </Link>
                                    <div className="dropdown-menu rounded-0 m-0">
                                        <Link to={"/owner/addvehicles"} className="dropdown-item">
                                            Add Vehicles
                                        </Link>
                                        <Link to={"/owner/managevehicles"} className="dropdown-item">
                                            Manage Vehicles
                                        </Link>

                                    </div>
                                </div>
                                <div className="nav-item dropdown">
                                    <Link
                                        to="#"
                                        className="nav-link dropdown-toggle"
                                        data-toggle="dropdown"
                                    >
                                        ManageBooking
                                    </Link>
                                    <div className="dropdown-menu rounded-0 m-0">
                                        <Link to={"/owner/managebooking"} className="dropdown-item">
                                            Pending
                                        </Link>
                                        <Link to={"/owner/approved"} className="dropdown-item">
                                        Approved
                                        </Link>
                                        <Link to={"/owner/cancelled"} className="dropdown-item">
                                            Cancelled
                                        </Link>
                                        <Link to={"/owner/rejected"} className="dropdown-item">
                                            Rejected
                                        </Link>

                                    </div>
                                </div>
                              
                                <div className="col-xl-2 col-lg-4 col-md-6">
                                    <Link
                                        onClick={logout}
                                        className="btn btn-primary btn-block mt-4"
                                        type="submit"
                                        style={{ height: 40 }}
                                    >
                                        Logout
                                    </Link>
                                </div>
                            </div>
                        </div>

                    </nav>
                </div>
            </div>
            {/* Navbar End */}

        </>
    )
}