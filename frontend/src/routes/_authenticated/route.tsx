import {createFileRoute,Outlet,redirect} from "@tanstack/react-router";
export const Route=createFileRoute("/_authenticated")({beforeLoad:async()=>{if(!localStorage.getItem("leamizh_admin_token"))throw redirect({to:"/auth"});},component:()=> <Outlet/>});
