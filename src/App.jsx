import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Footer from './layout/footer'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Master from './Layout/Master'
import Home from './User/Home'
import About from './User/About'
import Booking from './User/Booking'
import Services from './User/Services'
import Car from './User/Car'
import Detail from './User/Detail'
import Contact from './User/Contact'
import Team from './User/Team'
import Testimonial from './User/Testimonial'
import AdminMaster from './Layout/Admin/AdminMaster'
import AdminDashboard from './Admin/AdminDashboard'
import AddCategory from './Admin/AddCategory'
import ManageCategory from './Admin/ManageCategory'
import ManageOwner from './Admin/ManageOwner'
import ManageQueries from './Admin/ManageQueries'
import OwnerDashboard from './Owner/OwnerDashboard'
import OwnerMaster from './Layout/Owner/OwnerMaster'
import AddVehicles from './Owner/AddVehicles'
import ManageVehicles from './Owner/ManageVehicles'
import ManageBooking from './Owner/ManageBooking'
import Login from './Authentications/Login'
import OwnerRegister from './Authentications/OwnerRegister'
import CustomerRegister from './Authentications/CustomerRegister'
import { ToastContainer } from 'react-toastify'
import UpdateCategory from './Admin/UpdateCategory'
import UpdateVehicles from './Owner/UpdateVehicles'
import ManageCustomer from './Admin/ManageCustomer'
import Category from './User/Category'
import Vehicles from './User/Vehicles'
import TrackBooking from './User/TrackBooking'
import ApprovedBooking from './User/ApprovedBooking'
import CancelledBooking from './User/CancelledBooking'
import RejectedBooking from './User/RejectedBooking'
import Approved from './Owner/Approved'
import Cancelled from './Owner/Cancelled'
import Rejected from './Owner/Rejected'
import Pending from './Owner/Pending'
import Completed from './Owner/Completed'
import PendingBooking from './User/PendingBooking'
import CompletedBooking from './User/CompletedBooking'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Master />}>
            <Route path='/' element={<Home />} />
            <Route path='/about' element={<About />} />
            <Route path='/services' element={<Services />} />
            <Route path='/car' element={<Car />} />
            <Route path='/category' element={<Category />} />
            <Route path='/vehicles/:id' element={<Vehicles />} />
            <Route path='/details' element={<Detail />} />
            <Route path='/booking/:id' element={<Booking />} />
            <Route path='/trackbooking' element={<TrackBooking />} />
            <Route path='/pendingbooking' element={<PendingBooking />} />
            <Route path='/approvedbooking' element={<ApprovedBooking />} />
            <Route path='/completed' element={<CompletedBooking/>} />
            <Route path='/cancelledbooking' element={<CancelledBooking />} />
            <Route path='/rejectedbooking' element={<RejectedBooking />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/team' element={<Team />} />
            <Route path='/testimonials' element={<Testimonial />} />
            <Route path='/login' element={<Login />} />
            <Route path='/owneregister' element={<OwnerRegister />} />
            <Route path='/customeregister' element={<CustomerRegister />} />
          </Route>

          <Route path='/admin' element={<AdminMaster />}>
            <Route path='/admin' element={<AdminDashboard />} />
            <Route path='/admin/addcategory' element={<AddCategory />} />
            <Route path='/admin/managecategory' element={<ManageCategory />} />
            <Route path='/admin/updatecategory/:id' element={<UpdateCategory />} />
            <Route path='/admin/manageowner' element={<ManageOwner />} />
            <Route path='/admin/managecustomer' element={<ManageCustomer />} />
            <Route path='/admin/managequeries' element={<ManageQueries />} />
          </Route>

          <Route path='/owner' element={<OwnerMaster />}>
            <Route path='/owner' element={<OwnerDashboard />} />
            <Route path='/owner/addvehicles' element={<AddVehicles />} />
            <Route path='/owner/managevehicles' element={<ManageVehicles />} />
            <Route path='/owner/updatevehicles/:id' element={<UpdateVehicles />} />
            <Route path='/owner/managebooking' element={<ManageBooking />} />
            <Route path='/owner/approved' element={<Approved />} />
            <Route path='/owner/completed' element={<Completed />} />
            <Route path='/owner/cancelled' element={<Cancelled />} />
            <Route path='/owner/rejected' element={<Rejected />} />
            <Route path='/owner/pending' element={<Pending />} />
          </Route>
        </Routes>
      </BrowserRouter>

      <ToastContainer />
    </>
  )
}

export default App
