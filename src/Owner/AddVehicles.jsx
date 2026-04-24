import { useEffect, useState } from "react"
import apiServices from "../Apiservices/apiServices";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function AddVehicles() {
    const [VehicleName, setVehicleName] = useState("");
    const [description, setDescription] = useState("");
    const [vehicleImage, setVehicleImage] = useState({}); description
    const [imageName, setImageName] = useState("");
    const [ownerId, setOwnerId] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [make, setMake] = useState("");
    const [model, setModel] = useState("");
    const [fuelType, setFuelType] = useState("");
    const [mileage, setMileage] = useState("");
    const [year, setYear] = useState("");
    const [pricePerDay, setPricePerDay] = useState("");
    const [plateNumber, setPlatenumber] = useState("");
    const [categoryData, setCategoryData] = useState([]);

    const nav = useNavigate()
    const imageHandle = (e) => {
        setVehicleImage(e.target.files[0]);
        setImageName(e.target.value);
    };
    const addVehicles = (e) => {
        e.preventDefault();
        let token = sessionStorage.getItem("token");

        let data = new FormData()
        data.append("vehicleName", VehicleName)
        data.append("description", description)
        data.append("vehicleImage", vehicleImage)
        data.append("ownerId", sessionStorage.getItem("ownerId"))
        data.append("categoryId", categoryId)
        data.append("make", make)
        data.append("model", model)
        data.append("mileage", mileage)
        data.append("fuelType", fuelType)
        data.append("year", year)
        data.append("pricePerDay", pricePerDay)
        data.append("plateNumber", plateNumber)
        apiServices.addVehicles(data, { headers: { authorization: token } })
            .then((res) => {
                if (res.data.success == true) {
                    toast.success(res.data.message)
                    setTimeout(() => {
                        nav("/owner/managevehicles")
                    }, 500);
                }
            })


            .catch((err) => {
                toast.error("SOMETHING WENT WRONG")
            })
    }
    useEffect(() => {
        apiServices.getCategorydata()
            .then((res) => {
                setCategoryData(res.data.data)
                console.log(res.data.data)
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
                <h1 className="display-3 text-uppercase text-white mb-3">Add Vehicles</h1>
                <div className="d-inline-flex text-white">
                    <h6 className="text-uppercase m-0">
                        <a className="text-white" href="">
                            Dashboard
                        </a>
                    </h6>
                    <h6 className="text-body m-0 px-3">/</h6>
                    <h6 className="text-uppercase text-body m-0">Add Vehicles</h6>
                </div>
            </div>
            {/* Page Header Start */}
            {/* Contact Start */}
            <div className="container-fluid py-5">
                <div className="container pt-5 pb-3">
                    <h1 className="display-4 text-uppercase text-center mb-5">Add Vehicles</h1>
                    <div className="row">
                        <div className="col-lg-7 mx-auto mb-2">
                            <div className="contact-form bg-light mb-4" style={{ padding: 30 }}>
                                <form onSubmit={addVehicles}>
                                    <div className="row">
                                        <div className="col-12 form-group">
                                            <input
                                                type="text"
                                                className="form-control p-4"
                                                placeholder="VehicleName"
                                                required
                                                value={VehicleName}
                                                onChange={(e) => setVehicleName(e.target.value)}
                                            />
                                        </div>
                                        <div className="col-12 form-group">
                                            <input
                                                type="text"
                                                className="form-control p-4"
                                                placeholder="description"
                                                required
                                                value={description}
                                                onChange={(e) => setDescription(e.target.value)}
                                            />
                                        </div>

                                        <div className="col-12 from-group">
                                            <input
                                                style={{ height: "70px" }}
                                                type="file"
                                                className="form-control p-4"
                                                placeholder="VehicleImage"
                                                required="required"
                                                onChange={imageHandle}
                                            />
                                        </div>

                                        <div className="col-12 mt-3 from-group">
                                            <select className="form-control" value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
                                                <option>Select Category</option>
                                                {
                                                    categoryData?.map((el) => (
                                                        <>
                                                            <option value={el._id}>{el.categoryName}</option>
                                                        </>
                                                    ))
                                                }
                                            </select>
                                        </div>

                                        <div className="col-12 mt-3 form-group">
                                            <input
                                                type="text"
                                                className="form-control py-3 px-4"
                                                placeholder="Make"
                                                required
                                                value={make}
                                                onChange={(e) => setMake(e.target.value)}
                                            />
                                        </div>

                                        <div className="col-12 mt-3 form-group">
                                            <input
                                                type="text"
                                                className="form-control py-3 px-4"
                                                placeholder="Model"
                                                required
                                                value={model}
                                                onChange={(e) => setModel(e.target.value)}
                                            />
                                        </div>

                                        <div className="col-12 mt-3 form-group">
                                            <input
                                                type="text"
                                                className="form-control py-3 px-4"
                                                placeholder="Mileage"
                                                required
                                                value={mileage}
                                                onChange={(e) => setMileage(e.target.value)}
                                            />
                                        </div>

                                        <div className="col-12 mt-3 form-group">
                                            <input
                                                type="number"
                                                className="form-control py-3 px-4"
                                                placeholder="Year"
                                                required
                                                value={year}
                                                onChange={(e) => setYear(e.target.value)}
                                            />
                                        </div>

                                        <div className="col-12 mt-3 form-group">
                                            <input
                                                type="text"
                                                className="form-control py-3 px-4"
                                                placeholder="Plate Number"
                                                required
                                                value={plateNumber}
                                                onChange={(e) => setPlatenumber(e.target.value)}
                                            />
                                        </div>

                                        <div className="col-12 mt-3 form-group">
                                            <input
                                                type="text"
                                                className="form-control py-3 px-4"
                                                placeholder="Fuel type"
                                                required
                                                value={fuelType}
                                                onChange={(e) => setFuelType(e.target.value)}
                                            />
                                        </div>
                                        <div className="col-12 mt-3 form-group">
                                            <input
                                                type="number"
                                                className="form-control py-3 px-4"
                                                placeholder="Price per day"
                                                required
                                                value={pricePerDay}
                                                onChange={(e) => setPricePerDay(e.target.value)}
                                            />
                                        </div>

                                        <button className="btn btn-primary py-3 px-5" type="submit">
                                            Add Vehicle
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