import { createBrowserRouter } from "react-router";
import MasterLayout from "../Layout/MasterLayout";
import Dashboard from "../page/DashBoard";
import CreateUser from "../page/CreateUser";





export const router = createBrowserRouter([
  {
    path: "/",
    Component: MasterLayout,
    children:[
      {
        index: true,
        Component:Dashboard
      },
      {
        path:"/createUser",
        Component:CreateUser
      }
    ]
  },

]);