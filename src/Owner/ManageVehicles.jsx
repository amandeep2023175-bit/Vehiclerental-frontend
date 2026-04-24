import { useEffect, useState } from "react"
import apiServices from "../Apiservices/apiServices"
import { toast } from "react-toastify"
import { Link } from "react-router-dom"

export default function ManageVehicles() {
    const [vehiclesData, setVehiclesData] = useState([])
    const [isDelete, setIsDelete] = useState(false)

    useEffect(() => {
        let data = {
            ownerId: sessionStorage.getItem("ownerId")
        }
        apiServices.getVehiclesData(data)
            .then((res) => {
                setVehiclesData(res.data.data)
                console.log("vehicle data is:", res.data.data)
            })
            .catch((err) => {
                toast.error(err.message)
                console.log(err)
            })

    }, [isDelete])

    let deleteData = (id) => {
        setIsDelete(true)
        let data = {
            _id: id
        }
        apiServices.deleteVehiclesdata(data)
            .then((res) => {
                toast.success(res.data.message)
                setIsDelete(false)
            })
            .catch((err) => {
                toast.error(err.message)
                console.log(err)
            })
    }

    return (
        <>
            <div className="container-fluid page-header">
                <h1 className="display-3 text-uppercase text-white mb-3">Manange Vehicles</h1>
                <div className="d-inline-flex text-white">
                    <h6 className="text-uppercase m-0">
                        <a className="text-white" href="">
                            Dashboard
                        </a>
                    </h6>
                    <h6 className="text-body m-0 px-3">/</h6>
                    <h6 className="text-uppercase text-body m-0">Manage Vehicles</h6>
                </div>
            </div>
            {/* Page Header Start */}
            {/* Contact Start */}
            <div className="container-fluid py-5">
                <div className="container pt-5 pb-3">
                    <h1 className="display-4 text-uppercase text-center mb-5">Manage Vehicles</h1>
                    <div className="row">
                        <div className="col-lg-12 mx-auto mb-2">
                            <div className="table table-responsive">
                                <table className="table table-bordered">
                                    <thead>
                                        <tr>
                                            <th scope="col">Sr No. </th>
                                            <th scope="col">VehicleName</th>
                                            <th scope="col">Description</th>
                                            <th scope="col">category Name</th>
                                            <th scope="col">make</th>
                                            <th scope="col">model</th>
                                            <th scope="col">mileage</th>
                                            <th scope="col">year</th>
                                            <th scope="col">pricePerDay</th>
                                            <th scope="col">platenumber</th>
                                            <th scope="col">fuelType</th>
                                            <th scope="col">Image</th>
                                            <th scope="col">Delete</th>
                                            <th scope="col">Update</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            vehiclesData?.map((el, index) => (
                                                <>
                                                    <tr>
                                                        <th scope="row">{index + 1}</th>
                                                        <td>{el.vehicleName}</td>
                                                        <td>{el.description}</td>
                                                        <td>{el.categoryId?.categoryName}</td>
                                                        <td>{el.make}</td>
                                                        <td>{el.model}</td>
                                                        <td>{el.mileage}</td>
                                                        <td>{el.year}</td>
                                                        <td>{el.pricePerDay}</td>
                                                        <td>{el.plateNumber}</td>
                                                        <td>{el.fuelType}</td>
                                                        <td>
                                                            <img src={el.vehicleImage} height={200} />
                                                        </td>
                                                        <td>
                                                            <button className="btn btn-danger" onClick={() => deleteData(el._id)}>Delete</button>
                                                        </td>
                                                        <td>
                                                            <Link to={'/owner/updatevehicles/' + el._id} >
                                                                <button className="btn btn-primary">Update</button>
                                                            </Link>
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