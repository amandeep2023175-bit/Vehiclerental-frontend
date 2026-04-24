import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import apiServices from "../Apiservices/apiServices";
import { toast } from "react-toastify";

export default function UpdateVehicles() {
    const [vehicleName, setVehicleName] = useState("");
    const [description, setDescription] = useState("");
    const [vehicleImage, setVehicleImage] = useState(null);
    const [ownerId, setOwnerId] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [make, setMake] = useState("");
    const [model, setModel] = useState("");
    const [mileage, setMileage] = useState("");
    const [year, setYear] = useState("");
    const [fuelType, setFuelType] = useState("");
    const [pricePerDay, setPricePerDay] = useState("");
    const [plateNumber, setPlatenumber] = useState("");
    const [previousImage, setPreviousImage] = useState("");
    const [previewImage, setPreviewImage] = useState("");

    const nav = useNavigate();
    const { id } = useParams();

    const imageHandle = (e) => {
        const file = e.target.files[0];
        if (file) {
            setVehicleImage(file);
            setPreviewImage(URL.createObjectURL(file));
        }
    };


    useEffect(() => {
        apiServices
            .getsingleVehicleData({ _id: id })
            .then((res) => {
                const data = res.data.data;
                setVehicleName(data.vehicleName);
                setDescription(data.description);
                setPreviousImage(data.vehicleImage);
                setOwnerId(data.ownerId);
                setCategoryId(data.categoryId);
                setMake(data.make);
                setModel(data.model);
                setYear(data.year);
                setFuelType(data.fuelType);
                setPricePerDay(data.pricePerDay);
                setPlatenumber(data.plateNumber);
                
            })
            .catch((err) => {
                toast.error("Failed to load Vehicle");
                console.log(err);
            });

    }, [id]);



    const updateVehicle = (e) => {
        e.preventDefault();

        const token = sessionStorage.getItem("token");
        const data = new FormData();
        data.append("_id", id);
        data.append("vehicleName", vehicleName);
        data.append("description", description);
        data.append("ownerId", ownerId);
        data.append("categoryId", categoryId);
        data.append("make", make);
        data.append("model", model);
        data.append("mileage", mileage);
        data.append("year", year);
        data.append("fuelType", fuelType);
        data.append("plateNumber", plateNumber);


        if (vehicleImage) {
            data.append("vehicleImage", vehicleImage);
        } else {
            data.append("previousImage", previousImage);
        }

        apiServices
            .updateVehicleData(data, {

                headers: {
                    authorization: token,
                    "Content-Type": "multipart/form-data",
                },
            })
            .then((res) => {
                if (res.data.success === true) {
                    toast.success(res.data.message);
                    setTimeout(() => {
                        nav("/owner/managevehicles");
                    }, 500);
                }
            })
            .catch(() => {
                toast.error("Something went wrong");
            });
    };

    return (
        <>
            <div className="container-fluid page-header">
                <h1 className="display-3 text-uppercase text-white mb-3">
                    Update Vehicle
                </h1>
            </div>

            <div className="container-fluid py-5">
                <div className="container">
                    <h1 className="display-4 text-uppercase text-center mb-5">
                        Update Vehicle
                    </h1>

                    <div className="row">
                        <div className="col-lg-7 mx-auto">
                            <div className="contact-form bg-light p-4">
                                <form onSubmit={updateVehicle}>
                                    <div className="form-group mb-3">
                                        <input
                                            type="text"
                                            className="form-control p-3"
                                            placeholder="Vehicle Name"
                                            value={vehicleName}
                                            onChange={(e) => setVehicleName(e.target.value)}
                                            required
                                        />
                                    </div>


                                    <div className="form-group mb-3 text-center">
                                        <img
                                            src={previousImage}
                                            alt="Vehicle"
                                            height="200"
                                            style={{ objectFit: "cover", borderRadius: "10px" }}
                                        />
                                    </div>

                                    <div className="form-group mb-3">
                                        <input
                                            type="file"
                                            className="form-control p-3"
                                            accept="image/*"
                                            onChange={imageHandle}
                                        />
                                    </div>


                                    <div className="form-group mb-3">
                                        <textarea
                                            className="form-control py-3 px-4"
                                            rows={5}
                                            placeholder="Description"
                                            value={description}
                                            onChange={(e) => setDescription(e.target.value)}
                                            required
                                        >{description}</textarea>
                                    </div>
                                    <div className="form-group">
                                        <input
                                            type="text"
                                            className="form-control py-3 px-4"
                                            placeholder="Mileage"
                                            required
                                            value={mileage}
                                            onChange={(e) => setMileage(e.target.value)}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <input
                                            type="text"
                                            className="form-control py-3 px-4"
                                            placeholder="Model"
                                            required
                                            value={model}
                                            onChange={(e) => setModel(e.target.value)}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <input
                                            type="text"
                                            className="form-control py-3 px-4"
                                            placeholder="Make"
                                            required
                                            value={make}
                                            onChange={(e) => setMake(e.target.value)}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <input
                                            type="number"
                                            className="form-control py-3 px-4"
                                            placeholder="Year"
                                            required
                                            value={year}
                                            onChange={(e) => setYear(e.target.value)}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <input
                                            type="text"
                                            className="form-control py-3 px-4"
                                            placeholder="Fuel type"
                                            required
                                            value={fuelType}
                                            onChange={(e) => setFuelType(e.target.value)}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <input
                                            type="text"
                                            className="form-control py-3 px-4"
                                            placeholder="Plate Number"
                                            required
                                            value={plateNumber}
                                            onChange={(e) => setPlatenumber(e.target.value)}
                                        />
                                    </div>
                                    <div className="form-group">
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
                                        Save
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}
