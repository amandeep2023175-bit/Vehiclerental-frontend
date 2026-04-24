import { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiServices from "../Apiservices/apiServices";
import { toast } from "react-toastify";

export default function AddCategory() {

    const [categoryName, setCategoryName] = useState("");
    const [description, setDescription] = useState("");
    const [categoryImage, setcategoryImage] = useState({});
    const [imageName, setImageName] = useState("");


    const nav = useNavigate()

    const imageHandle = (e) => {
        setcategoryImage(e.target.files[0]);
        setImageName(e.target.value);
    };

    const addCategory = (e) => {
        e.preventDefault();
        let token = sessionStorage.getItem("token");

        let data = new FormData()
        data.append("categoryName", categoryName)
        data.append("categoryImage",categoryImage)
        data.append("description",description)


        apiServices.addCategory(data, { headers: { authorization: token } })
            .then((res) => {
                if (res.data.success == true) {
                    toast.success(res.data.message)
                    setTimeout(() => {
                        nav("/admin/managecategory")
                    }, 500);
                }
            })
            .catch((err) => {
                toast.error("SOMETHING WENT WRONG")
            })
    }
    return (
        <>
            {/* Page Header Start */}
            <div className="container-fluid page-header">
                <h1 className="display-3 text-uppercase text-white mb-3">Add Category</h1>
                <div className="d-inline-flex text-white">
                    <h6 className="text-uppercase m-0">
                        <a className="text-white" href="">
                            Home
                        </a>
                    </h6>
                    <h6 className="text-body m-0 px-3">/</h6>
                    <h6 className="text-uppercase text-body m-0">Add Category</h6>
                </div>
            </div>
            {/* Page Header Start */}
            {/* Contact Start */}
            <div className="container-fluid py-5">
                <div className="container pt-5 pb-3">
                    <h1 className="display-4 text-uppercase text-center mb-5">Add Category</h1>
                    <div className="row">
                        <div className="col-lg-7 mx-auto mb-2">
                            <div className="contact-form bg-light mb-4" style={{ padding: 30 }}>
                                <form onSubmit={addCategory}>
                                    <div className="row">
                                        <div className="col-12 form-group">
                                            <input
                                                type="text"
                                                className="form-control p-4"
                                                placeholder="Category Name"
                                                required="required"
                                                value={categoryName} onChange={(e) => { setCategoryName(e.target.value) }}
                                            />
                                        </div>

                                    </div>

                                    <div className="row">
                                        <div className="col-12 form-group">
                                            <input
                                                type="file"
                                                className="form-control p-4"
                                                placeholder="Category Image"
                                                required="required"
                                                onChange={imageHandle}
                                            />
                                        </div>

                                    </div>

                                    <div className="form-group">
                                        <textarea
                                            className="form-control py-3 px-4"
                                            rows={5}
                                            placeholder="Description"
                                            required="required"
                                            value={description} onChange={(e) => { setDescription(e.target.value) }}
                                        />
                                    </div>
                                    <div>
                                        <button className="btn btn-primary py-3 px-5" type="submit">
                                            Save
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