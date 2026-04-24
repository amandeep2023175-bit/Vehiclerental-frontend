import { useEffect, useState } from "react"
import apiServices from "../Apiservices/apiServices";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

export default function ManageCategory() {
    const[categoryData,setCategoryData]=useState([]);
    const[isDelete,setIsDelete] = useState(false)

    useEffect(()=>{
        apiServices.getCategorydata()
        .then((res)=>{
            setCategoryData(res.data.data)
        })
        .catch((err)=>{
            toast.error(err.message)
            console.log(err)
        })
    },[isDelete])

    let deleteData = (id)=>{
        setIsDelete(true)
          let data = {
            _id:id
          }

          apiServices.deleteCategorydata(data)
          .then((res)=>{
            toast.success(res.data.message)
            setIsDelete(false)
          })
          .catch((err)=>{
            toast.error(err.message)
            console.log(err)
          })
    }


    return (
        <>
            <div className="container-fluid page-header">
                <h1 className="display-3 text-uppercase text-white mb-3">Manange Category</h1>
                <div className="d-inline-flex text-white">
                    <h6 className="text-uppercase m-0">
                        <a className="text-white" href="">
                            Dashboard
                        </a>
                    </h6>
                    <h6 className="text-body m-0 px-3">/</h6>
                    <h6 className="text-uppercase text-body m-0">Manage Category</h6>
                </div>
            </div>
            {/* Page Header Start */}
            {/* Contact Start */}
            <div className="container-fluid py-5">
                <div className="container pt-5 pb-3">
                    <h1 className="display-4 text-uppercase text-center mb-5">Manage Category</h1>
                    <div className="row">
                        <div className="col-lg-12 mx-auto mb-2">
                            <table class="table table-bordered">
                                <thead>
                                    <tr>
                                        <th scope="col">Sr No.</th>
                                        <th scope="col">Category Name</th>
                                        <th scope="col">Description</th>
                                        <th scope="col">Image</th>
                                        <th scope="col">Delete</th>
                                        <th scope="col">Update</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                     categoryData?.map((el,index)=>(
                                        <>
                                        <tr>
                                        <th scope="row">{index+1}</th>
                                        <td>{el.categoryName}</td>
                                        <td>{el.description}</td>
                                        <td>
                                            <img src={el.categoryImage} height={200}/>
                                        </td>
                                        <td>
                                            <button className="btn btn-danger" onClick={()=>deleteData(el._id)}>Delete</button>
                                        </td>
                                        <td>
                                            <Link to={'/admin/updatecategory/'+ el._id}>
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
            {/* Contact End */}
            {/* Vendor Start */}
           
        </>
    )
}