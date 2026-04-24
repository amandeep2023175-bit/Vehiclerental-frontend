import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import apiServices from "../Apiservices/apiServices";

export default function ManageOwner() {
    const [ownerData, setOwnerData] = useState([]);


    useEffect(() => {
        apiServices.getownerdata()
            .then((res) => {
                setOwnerData(res.data.data);
            })
            .catch((err) => {
                toast.error(err.message);
            });
    }, []);

    return (
        <>
            <div className="container-fluid page-header">
                <h1 className="display-3 text-uppercase text-white mb-3">Manange Owner</h1>
                <div className="d-inline-flex text-white">
                    <h6 className="text-uppercase m-0">
                        <a className="text-white" href="">
                            Dashboard
                        </a>
                    </h6>
                    <h6 className="text-body m-0 px-3">/</h6>
                    <h6 className="text-uppercase text-body m-0">Manage Owner</h6>
                </div>
            </div>
            {/* Page Header Start */}
            {/* Contact Start */}
            <div className="container-fluid py-5">
                <div className="container pt-5 pb-3">
                    <h1 className="display-4 text-uppercase text-center mb-5">Manage Owner</h1>
                    <div className="row">
                        <div className="col-lg-12 mx-auto mb-2">
                            <table class="table table-bordered">
                                <thead className="table-dark">
                                    <tr>
                                        <th>Sr no.</th>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Contact</th>
                                        <th>Address</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {ownerData.length > 0 ? (
                                        ownerData.map((own, index) => (
                                            <tr key={own._id}>
                                                <td>{index + 1}</td>
                                                <td>{own.name}</td>
                                                <td>{own.email}</td>
                                                <td>{own.contact}</td>
                                                <td>{own.address}</td>
                                                <td>{own.status}</td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" className="text-center">
                                                No Owner found
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                    </div>
                </div>
            </div>
            {/* Contact End */}
            {/* Vendor Start */}
        </>
    )
}