import React from 'react'
import { Routes, Route } from "react-router-dom"
import Login from "../pages/Login";
import Sales from "../pages/sales.js"
import InputSales from '../pages/inputSales.js'
import Costs from "../pages/costs.js"
import InputCost from "../pages/inputCost.js"
import Stok from "../pages/stok.js"
import Pengisian from "../pages/do.js"
import Customers from "../pages/customers.js"
import Products from "../pages/products.js"
import salesReport from "../pages/laporanPenjualan.js"
import PrivateRoute from "./privateRoutes";

const Router = () => {
  return (
    <React.Fragment>
      <Routes>
        <Route exact path="/" Component={Login} />
        <Route exact path="/login" Component={Login} />
        <Route exact path="/penjualan" element={<PrivateRoute Component={Sales} />} />
        <Route exact path="/penjualan/input" element={<PrivateRoute Component={InputSales} />} />
        <Route exact path="/biaya" element={<PrivateRoute Component={Costs} />} />
        <Route exact path="/biaya/input" element={<PrivateRoute Component={InputCost} />} />
        <Route exact path="/stok" element={<PrivateRoute Component={Stok} />} />
        <Route exact path="/pengisian" element={<PrivateRoute Component={Pengisian} />} />
        <Route exact path="/master/customers" element={<PrivateRoute Component={Customers} />} />
        <Route exact path="/master/products" element={<PrivateRoute Component={Products} />} />
        <Route exact path="/laporan/penjualan" element={<PrivateRoute Component={salesReport} />} />
      </Routes>
    </React.Fragment>
  )
}

export default Router