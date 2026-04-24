import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import apiServices from "../Apiservices/apiServices";
import { toast } from "react-toastify";

export default function UpdateCategory() {
  const [categoryName, setCategoryName] = useState("");
  const [description, setDescription] = useState("");
  const [categoryImage, setCategoryImage] = useState(null);
  const [previousImage, setPreviousImage] = useState("");
  const [previewImage, setPreviewImage] = useState("");

  const nav = useNavigate();
  const { id } = useParams();

  const imageHandle = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCategoryImage(file);
      setPreviewImage(URL.createObjectURL(file)); 
    }
  };

 
  useEffect(() => {
    apiServices
      .getsingleCategoryData({ _id: id })
      .then((res) => {
        const data = res.data.data;
        setCategoryName(data.categoryName);
        setDescription(data.description);
        setPreviousImage(data.categoryImage); 
      })
      .catch((err) => {
        toast.error("Failed to load category");
        console.log(err);
      });

  }, [id]);


  
  const updateCategory = (e) => {
    e.preventDefault();

    const token = sessionStorage.getItem("token");
    const data = new FormData();
    

    data.append("_id", id);
    data.append("categoryName", categoryName);
    data.append("description", description);

    if (categoryImage) {
      data.append("categoryImage", categoryImage);
    } else {
      data.append("previousImage", previousImage);
    }

    apiServices
      .updateCategoryData(data, {
        
        headers: {
          authorization: token,
          "Content-Type": "multipart/form-data",
        },
      })
      .then((res) => {
        if (res.data.success === true) {
          toast.success(res.data.message);
          setTimeout(() => {
            nav("/admin/managecategory");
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
          Update Category
        </h1>
      </div>

      <div className="container-fluid py-5">
        <div className="container">
          <h1 className="display-4 text-uppercase text-center mb-5">
            Update Category
          </h1>

          <div className="row">
            <div className="col-lg-7 mx-auto">
              <div className="contact-form bg-light p-4">
                <form onSubmit={updateCategory}>
                  <div className="form-group mb-3">
                    <input
                      type="text"
                      className="form-control p-3"
                      placeholder="Category Name"
                      value={categoryName}
                      onChange={(e) => setCategoryName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group mb-3 text-center">
                    <img
                      src={previousImage}
                      alt="Category"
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
