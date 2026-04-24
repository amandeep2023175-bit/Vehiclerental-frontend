export default function Team() {
    return (
        <>
            <>
                {/* Search Start */}
                <div className="container-fluid bg-white pt-3 px-lg-5">
                    <div className="row mx-n2">
                        <div className="col-xl-2 col-lg-4 col-md-6 px-2">
                            <select className="custom-select px-4 mb-3" style={{ height: 50 }}>
                                <option selected="">Pickup Location</option>
                                <option value={1}>Location 1</option>
                                <option value={2}>Location 2</option>
                                <option value={3}>Location 3</option>
                            </select>
                        </div>
                        <div className="col-xl-2 col-lg-4 col-md-6 px-2">
                            <select className="custom-select px-4 mb-3" style={{ height: 50 }}>
                                <option selected="">Drop Location</option>
                                <option value={1}>Location 1</option>
                                <option value={2}>Location 2</option>
                                <option value={3}>Location 3</option>
                            </select>
                        </div>
                        <div className="col-xl-2 col-lg-4 col-md-6 px-2">
                            <div className="date mb-3" id="date" data-target-input="nearest">
                                <input
                                    type="text"
                                    className="form-control p-4 datetimepicker-input"
                                    placeholder="Pickup Date"
                                    data-target="#date"
                                    data-toggle="datetimepicker"
                                />
                            </div>
                        </div>
                        <div className="col-xl-2 col-lg-4 col-md-6 px-2">
                            <div className="time mb-3" id="time" data-target-input="nearest">
                                <input
                                    type="text"
                                    className="form-control p-4 datetimepicker-input"
                                    placeholder="Pickup Time"
                                    data-target="#time"
                                    data-toggle="datetimepicker"
                                />
                            </div>
                        </div>
                        <div className="col-xl-2 col-lg-4 col-md-6 px-2">
                            <select className="custom-select px-4 mb-3" style={{ height: 50 }}>
                                <option selected="">Select A Car</option>
                                <option value={1}>Car 1</option>
                                <option value={2}>Car 1</option>
                                <option value={3}>Car 1</option>
                            </select>
                        </div>
                        <div className="col-xl-2 col-lg-4 col-md-6 px-2">
                            <button
                                className="btn btn-primary btn-block mb-3"
                                type="submit"
                                style={{ height: 50 }}
                            >
                                Search
                            </button>
                        </div>
                    </div>
                </div>
                {/* Search End */}
                {/* Page Header Start */}
                <div className="container-fluid page-header">
                    <h1 className="display-3 text-uppercase text-white mb-3">The Team</h1>
                    <div className="d-inline-flex text-white">
                        <h6 className="text-uppercase m-0">
                            <a className="text-white" href="">
                                Home
                            </a>
                        </h6>
                        <h6 className="text-body m-0 px-3">/</h6>
                        <h6 className="text-uppercase text-body m-0">The Team</h6>
                    </div>
                </div>
                {/* Page Header Start */}
                {/* Team Start */}
                <div className="container-fluid py-5">
                    <div className="container py-5">
                        <h1 className="display-4 text-uppercase text-center mb-5">
                            Meet Our Team
                        </h1>
                        <div
                            className="owl-carousel team-carousel position-relative"
                            style={{ padding: "0 30px" }}
                        >
                            <div className="team-item">
                                <img className="img-fluid w-100" src="img/team-1.jpg" alt="" />
                                <div className="position-relative py-4">
                                    <h4 className="text-uppercase">Full Name</h4>
                                    <p className="m-0">Designation</p>
                                    <div className="team-social position-absolute w-100 h-100 d-flex align-items-center justify-content-center">
                                        <a className="btn btn-lg btn-primary btn-lg-square mx-1" href="#">
                                            <i className="fab fa-twitter" />
                                        </a>
                                        <a className="btn btn-lg btn-primary btn-lg-square mx-1" href="#">
                                            <i className="fab fa-facebook-f" />
                                        </a>
                                        <a className="btn btn-lg btn-primary btn-lg-square mx-1" href="#">
                                            <i className="fab fa-linkedin-in" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                            <div className="team-item">
                                <img className="img-fluid w-100" src="img/team-2.jpg" alt="" />
                                <div className="position-relative py-4">
                                    <h4 className="text-uppercase">Full Name</h4>
                                    <p className="m-0">Designation</p>
                                    <div className="team-social position-absolute w-100 h-100 d-flex align-items-center justify-content-center">
                                        <a className="btn btn-lg btn-primary btn-lg-square mx-1" href="#">
                                            <i className="fab fa-twitter" />
                                        </a>
                                        <a className="btn btn-lg btn-primary btn-lg-square mx-1" href="#">
                                            <i className="fab fa-facebook-f" />
                                        </a>
                                        <a className="btn btn-lg btn-primary btn-lg-square mx-1" href="#">
                                            <i className="fab fa-linkedin-in" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                            <div className="team-item">
                                <img className="img-fluid w-100" src="img/team-3.jpg" alt="" />
                                <div className="position-relative py-4">
                                    <h4 className="text-uppercase">Full Name</h4>
                                    <p className="m-0">Designation</p>
                                    <div className="team-social position-absolute w-100 h-100 d-flex align-items-center justify-content-center">
                                        <a className="btn btn-lg btn-primary btn-lg-square mx-1" href="#">
                                            <i className="fab fa-twitter" />
                                        </a>
                                        <a className="btn btn-lg btn-primary btn-lg-square mx-1" href="#">
                                            <i className="fab fa-facebook-f" />
                                        </a>
                                        <a className="btn btn-lg btn-primary btn-lg-square mx-1" href="#">
                                            <i className="fab fa-linkedin-in" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                            <div className="team-item">
                                <img className="img-fluid w-100" src="img/team-4.jpg" alt="" />
                                <div className="position-relative py-4">
                                    <h4 className="text-uppercase">Full Name</h4>
                                    <p className="m-0">Designation</p>
                                    <div className="team-social position-absolute w-100 h-100 d-flex align-items-center justify-content-center">
                                        <a className="btn btn-lg btn-primary btn-lg-square mx-1" href="#">
                                            <i className="fab fa-twitter" />
                                        </a>
                                        <a className="btn btn-lg btn-primary btn-lg-square mx-1" href="#">
                                            <i className="fab fa-facebook-f" />
                                        </a>
                                        <a className="btn btn-lg btn-primary btn-lg-square mx-1" href="#">
                                            <i className="fab fa-linkedin-in" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Team End */}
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

        </>
    )
}