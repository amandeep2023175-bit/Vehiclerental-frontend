import { useEffect, useState } from "react";

import { toast } from "react-toastify";
import apiServices from "../Apiservices/apiServices";

export default function ManageCustomer() {

    const [customerData, setCustomerData] = useState([]);
    
    useEffect(() => {
        apiServices.getcustomerdata()
            .then((res) => {
                setCustomerData(res.data.data);
            })
            .catch((err) => {
                toast.error(err.message);
            });
    }, []);

    

    return (
        <>
            <div className="container-fluid page-header">
                <h1 className="display-3 text-uppercase text-white mb-3">
                    Manage Customers
                </h1>
            </div>

            <div className="container py-5">
                <h2 className="text-center mb-4">Customer List</h2>

                <table className="table table-bordered table-hover">
                    <thead className="table-dark">
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Status</th>
                            <th>Contact</th>
                            <th>Address</th>
                        </tr>
                    </thead>

                    <tbody>
                        {customerData.length > 0 ? (
                            customerData.map((cust, index) => (
                                <tr key={cust._id}>
                                    <td>{index + 1}</td>
                                    <td>{cust.name}</td>
                                    <td>{cust.email}</td>
                                    <td>{cust.status}</td>
                                    <td>{cust.contact}</td>
                                    <td>{cust.address}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="text-center">
                                    No customers found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </>
    );
}
