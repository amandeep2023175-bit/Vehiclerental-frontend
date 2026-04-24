import { useEffect, useState } from "react";
import apiServices from "../Apiservices/apiServices";
import { toast } from "react-toastify";

export default function ManageQueries() {

    const [queriesData, setQueriesData] = useState([]);


    useEffect(() => {
        apiServices.getQueriesData()
            .then((res) => {
                setQueriesData(res.data.data)
            })
            .catch((err) => {
                toast.error(err.message)
                console.log(err)
            })
    }, [])




    return (
        <>
            <div className="container-fluid page-header">
                <h1 className="display-3 text-uppercase text-white mb-3">Manage Queries</h1>
                <div className="d-inline-flex text-white">
                    <h6 className="text-uppercase m-0">
                        <a className="text-white" href="">
                            Dashboard
                        </a>
                    </h6>
                    <h6 className="text-body m-0 px-3">/</h6>
                    <h6 className="text-uppercase text-body m-0">Manage Queries</h6>
                </div>
            </div>
            {/* Page Header Start */}
            {/* Contact Start */}
            <div className="container-fluid py-5">
                <div className="container pt-5 pb-3">
                    <h1 className="display-4 text-uppercase text-center mb-5">Manage Queries</h1>
                    <div className="row">
                        <div className="col-lg-12 mx-auto mb-2">
                            <table class="table table-bordered">
                                <thead>
                                    <tr>
                                        <th scope="col">Sr No.</th>
                                        <th scope="col">Name</th>
                                        <th scope="col">Email</th>
                                        <th scope="col">Subject</th>
                                        <th scope="col">Message</th>
                                        <th scope="col">Action</th>

                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        queriesData?.map((el, index) => (
                                            <>
                                                <tr>
                                                    <th scope="row">{index + 1}</th>
                                                    <td>{el.name}</td>
                                                    <td>{el.email}</td>
                                                    <td>{el.subject}</td>
                                                    <td>{el.message}</td>
                                                    <td>
                                                        <a
                                                            href={`https://mail.google.com/mail/?view=cm&to=${el.email}&su=Replying to your enquiry&body=Hi ${el.name},`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                        >
                                                            <button style={{ color:"Blue" ,backgroundColor: "skyblue" }} >Reply</button>
                                                             </a>
                                                        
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
            {/* Contact End */}

        </>
    )
}