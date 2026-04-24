import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import apiServices from "../Apiservices/apiServices";

export default function Contact() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("")

    const nav = useNavigate()

    const addQuery = (e) => {
        e.preventDefault();


        let data = {
            name: name,
            email: email,
            subject: subject,
            message: message
        }

        apiServices.queryAdd(data)
            .then((res) => {
                if (res.data.success == true) {
                    toast.success(res.data.message)
                    setTimeout(() => {
                        nav("/")
                    }, 500);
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

    return (
        <>
            <>

                {/* Page Header Start */}
                <div className="container-fluid page-header">
                    <h1 className="display-3 text-uppercase text-white mb-3">Contact</h1>
                    <div className="d-inline-flex text-white">
                        <h6 className="text-uppercase m-0">
                            <a className="text-white" href="">
                                Home
                            </a>
                        </h6>
                        <h6 className="text-body m-0 px-3">/</h6>
                        <h6 className="text-uppercase text-body m-0">Contact</h6>
                    </div>
                </div>
                {/* Page Header Start */}
                {/* Contact Start */}
                <div className="container-fluid py-5">
                    <div className="container pt-5 pb-3">
                        <h1 className="display-4 text-uppercase text-center mb-5">Contact Us</h1>
                        <div className="row">
                            <div className="col-lg-7 mb-2">
                                <div className="contact-form bg-light mb-4" style={{ padding: 30 }}>
                                    <form onSubmit={addQuery}>
                                        <div className="row">
                                            <div className="col-6 form-group">
                                                <input
                                                    type="text"
                                                    className="form-control p-4"
                                                    placeholder="Your Name"
                                                    required="required"
                                                    value={name} onChange={(e) => { setName(e.target.value) }}
                                                />
                                            </div>
                                            <div className="col-6 form-group">
                                                <input
                                                    type="email"
                                                    className="form-control p-4"
                                                    placeholder="Your Email"
                                                    required="required"
                                                    value={email} onChange={(e) => { setEmail(e.target.value) }}
                                                />
                                            </div>
                                        </div>
                                        <div className="form-group">
                                            <input
                                                type="text"
                                                className="form-control p-4"
                                                placeholder="Subject"
                                                required="required"
                                                value={subject} onChange={(e) => { setSubject(e.target.value) }}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <textarea
                                                className="form-control py-3 px-4"
                                                rows={5}
                                                placeholder="Message"
                                                required="required"
                                                value={message} onChange={(e) => { setMessage(e.target.value) }}
                                            />
                                        </div>
                                        <div>
                                            <button className="btn btn-primary py-3 px-5" type="submit">
                                                Send Message
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                            <div className="col-lg-5 mb-2">
                                <div
                                    className="bg-secondary d-flex flex-column justify-content-center px-5 mb-4"
                                    style={{ height: 435 }}
                                >
                                    <div className="d-flex mb-3">
                                        <i className="fa fa-2x fa-map-marker-alt text-primary flex-shrink-0 mr-3" />
                                        <div className="mt-n1">
                                            <h5 className="text-light">Head Office</h5>
                                            <p>123 Street, New York, USA</p>
                                        </div>
                                    </div>
                                    <div className="d-flex mb-3">
                                        <i className="fa fa-2x fa-map-marker-alt text-primary flex-shrink-0 mr-3" />
                                        <div className="mt-n1">
                                            <h5 className="text-light">Branch Office</h5>
                                            <p>123 Street, New York, USA</p>
                                        </div>
                                    </div>
                                    <div className="d-flex mb-3">
                                        <i className="fa fa-2x fa-envelope-open text-primary flex-shrink-0 mr-3" />
                                        <div className="mt-n1">
                                            <h5 className="text-light">Customer Service</h5>
                                            <p>customer@example.com</p>
                                        </div>
                                    </div>
                                    <div className="d-flex">
                                        <i className="fa fa-2x fa-envelope-open text-primary flex-shrink-0 mr-3" />
                                        <div className="mt-n1">
                                            <h5 className="text-light">Return &amp; Refund</h5>
                                            <p className="m-0">refund@example.com</p>
                                        </div>
                                    </div>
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

        </>
    )
}