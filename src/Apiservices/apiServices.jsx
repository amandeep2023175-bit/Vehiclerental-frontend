import axios from "axios";

const BASE_URL = "https://render.com/docs/troubleshooting-deploys/api/"

class apiServices {

    getToken() {
        let obj = {
            authorization: sessionStorage.getItem("token")
        }
        return obj;
    }

    customerRegister(data) {
        return axios.post(BASE_URL + "customer/register", data)
    }

    login(data) {
        return axios.post(BASE_URL + "user/login", data)
    }
    OwnerRegister(data) {
        return axios.post(BASE_URL + "owner/register", data)
    }

    addCategory(data) {
        return axios.post(BASE_URL + "category/add", data, { headers: this.getToken() })
    }

    getCategorydata(data) {
        return axios.post(BASE_URL + "category/getall", data)
    }

    deleteCategorydata(data) {
        return axios.post(BASE_URL + "category/delete", data)
    }
    queryAdd(data) {
        return axios.post(BASE_URL + "query/add", data)
    }
    getQueriesData(data) {
        return axios.post(BASE_URL + "query/getAll", data)
    }

    getsingleCategoryData(data) {
        return axios.post(BASE_URL + "category/getSingle", data)
    }
    updateCategoryData(data) {
        return axios.post(BASE_URL + "category/update", data, { headers: this.getToken() })
    }
    addVehicles(data) {
        return axios.post(BASE_URL + "vehicle/add", data, { headers: this.getToken() })
    }
    getVehiclesData(data) {
        return axios.post(BASE_URL + "vehicle/getAll", data)
    }
    deleteVehiclesdata(data) {
        return axios.post(BASE_URL + "vehicle/delete", data)
    }
    getsingleVehicleData(data){
        return axios.post(BASE_URL +"vehicle/getSingle",data)
    }
    updateVehicleData(data){
        return axios.post(BASE_URL +"vehicle/update",data,{ headers: this.getToken() })
    }
    
    getcustomerdata(data){
        return axios.post(BASE_URL +"customer/getAll",data)
    }
    getownerdata(data){
        return axios.post(BASE_URL +"owner/getAll",data)
    }
    Booking(data){
        return axios.post(BASE_URL +"booking/add",data,{ headers: this.getToken() })
    }
    getallBookingdata(data){
        return axios.post(BASE_URL +"booking/getall",data)

    }
    updateBookingStatus(data){
        return axios.post(BASE_URL +"booking/updatestatus",data,{ headers: this.getToken() })
    }
    
    

}


export default new apiServices();