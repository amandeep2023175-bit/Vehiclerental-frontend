import { Outlet } from "react-router-dom";
import OwnerFooter from "./OwnerFooter";
import OwnerHeader from "./OwnerHeader";

export default function OwnerMaster(){
    return(
        <>
        <OwnerHeader />
        <Outlet />
        <OwnerFooter />
        </>
    )
}