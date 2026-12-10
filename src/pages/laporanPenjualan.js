import React, { useState, useEffect } from "react";
import NavBar from "../components/Navbar.js";
import Chart from "../components/Chart.js";
import SalesChart from "../components/SalesChart.js";
import Swal from "sweetalert2";
import {getRecap} from "../api/index.js";

const SalesReport = () => {
  const currentDate = new Date();
  const [month, setMonth] = useState(
    `${currentDate.getFullYear()}-${String(
      currentDate.getMonth() + 1
    ).padStart(2, "0")}`
  );
  const [dataRecap, setDataRecap] = useState([]);
  const [annualRecap, setAnnualRecap] = useState([]);
  const [typeOfReport, setTypeOfReport] = useState("monthly");
  const [salesDataTonnage, setSalesDataTonnage] = useState([]);
  const [annualDataTonnage, setAnnualDataTonnage] = useState([]);
  const [salesDataRevenue, setSalesDataRevenue] = useState([]);
  const [annualDataRevenue, setAnnualDataRevenue] = useState([]);
  const [dataType, setDataType] = useState("rp");

  const fetchRecap = async () => {
    try {
      const response = await getRecap(month.slice(-2));
      const data = response.data.data;
      const annual_data = response.data.yearly_report;
      setDataRecap(data);
      setAnnualRecap(annual_data);
      setSalesDataTonnage(data.sales_projection.map((item) => ({ date: item.date, tonnage: item.tonage })));
      setSalesDataRevenue(data.sales_projection.map((item) => ({ date: item.date, sales: item.rp })));
      setAnnualDataTonnage(annual_data.sales_projection.map((item) => ({ date: item.month, tonnage: item.tonage })));
      setAnnualDataRevenue(annual_data.sales_projection.map((item) => ({ date: item.month, sales: item.rp })));
      console.log("Recap data:", data);
    } catch (err) {
      console.log(err);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Gagal mengambil data",
        confirmButtonColor: "#222C5F",
        customClass: {
          popup: "rounded-xl w-[350px] text-sm"
        }
      });
    }
  };

  // FIRST LOAD
  useEffect(() => {
    fetchRecap();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [month, typeOfReport]);

  console.log(`INI DATAAAA ${JSON.stringify(dataRecap.driver_performance)}`)

  return (
    <div className="text-[#323232] bg-[#EEEFFD] min-h-[100vh]">
      <NavBar />

      <div className="flex gap-4 mx-10 my-5">
        <img src="/assets/chart.png" alt="" className="w-[60px] h-[55px]" />
        <div>
          <p className="text-2xl font-semibold">Laporan Penjualan</p>
          <p className="text-lg">Rangkuman penjualan berdasarkan periode.</p>
        </div>
      </div>

      <div className="flex justify-between bg-white rounded-xl mx-10 py-2 px-3">
        <div className="flex items-center gap-3">
          <p>Periode : </p>
          <input className={`${typeOfReport === "monthly" ? "block" : "hidden"} border-[1px] border-[#5a5a5a] p-1 rounded-lg`} type="month" value={month} onChange={(e) => setMonth(e.target.value)}></input>
          <p className={`${typeOfReport === "monthly" ? "hidden" : "block"}`}>2026</p>
        </div>
        {/* toggle */}
        <div>
          <select
            className="border border-[#222C5F] rounded-lg py-1 px-3"
            onChange={(e) => setTypeOfReport(e.target.value)}
          >
            <option value="monthly">Monthly Report</option>
            <option value="yearly">Yearly Report</option>
          </select>
        </div>
      </div>

      {/* rangkuman */}
      <div className="flex justify-between gap-4 mx-10 mt-3">
        {/* total penjualan */}
        <div className="flex gap-2 bg-white m-auto py-3 px-5 rounded-lg h-[100px] w-full">
          <div className="bg-[#d9eafd] p-3 rounded-full w-[60px] h-[60px]">
            <img src="/assets/cart.png" alt="chart" className="w-[40px] h-[40px]" />
          </div>
          <div>
            <p>Total Penjualan</p>          
            <p className="font-bold text-lg">Rp {typeOfReport === "monthly" ? dataRecap.sales?.toLocaleString() : annualRecap.sales?.toLocaleString()}</p>
          </div>
        </div>

        {/* total biaya */}
        <div className="flex gap-2 bg-white m-auto py-3 px-5 rounded-lg h-[100px] w-full">
          <div className="bg-[#d9eafd] p-1 rounded-full flex items-center w-[60px] h-[60px]">
            <img src="/assets/costs.png" alt="paper" className="w-[60px] h-[50px]" />
          </div>
          <div>
            <p>Total Biaya</p>          
            <p className="font-bold text-lg">Rp {typeOfReport === "monthly" ? dataRecap.costs?.toLocaleString() : annualRecap.costs?.toLocaleString()}</p>
          </div>
        </div>

        {/* total keuntungan */}
        <div className="flex gap-2 bg-white m-auto py-3 px-5 rounded-lg h-[100px] w-full">
          <div className="bg-[#d9eafd] p-3 rounded-full flex items-center w-[60px] h-[60px]">
            <img src="/assets/profit.png" alt="paper" className="w-[60px] h-[45px]" />
          </div>
          <div>
            <p>Total Laba</p>          
            <p className="font-bold text-lg">Rp {typeOfReport === "monthly" ? dataRecap.profit?.toLocaleString() : annualRecap.profit?.toLocaleString()}</p>
          </div>
        </div>

        {/* Kemasan Terjual */}
        <div className="flex gap-2 bg-white m-auto py-3 px-5 rounded-lg h-[100px] w-full">
          <div className="bg-[#d9eafd] p-1 rounded-full flex items-center w-[60px] h-[60px]">
            <img src="/assets/5kg.png" alt="paper" className="w-[60px] h-[50px]" />
          </div>
          <div>
            <p>Bag Terjual</p>          
            <p className="font-bold text-lg">5 kg : {typeOfReport === "monthly" ? dataRecap.total_bag?.find((item) => item.product_id === 2)?.total?.toLocaleString() : annualRecap.total_bag?.find((item) => item.product_id === 2)?.total?.toLocaleString()} bag</p>
          </div>
        </div>
        {/* Kemasan Terjual */}
        <div className="flex gap-2 bg-white m-auto py-3 px-5 rounded-lg h-[100px] w-full">
          <div className="bg-[#d9eafd] p-1 rounded-full flex items-center w-[60px] h-[60px]">
            <img src="/assets/10kg.png" alt="paper" className="w-[60px] h-[50px]" />
          </div>
          <div>
            <p>Bag Terjual</p>          
            <p className="font-bold text-lg">10 kg : {typeOfReport === "monthly" ? dataRecap.total_bag?.find((item) => item.product_id === 1)?.total?.toLocaleString() : annualRecap.total_bag?.find((item) => item.product_id === 1)?.total?.toLocaleString()} bag</p>
          </div>
        </div>
      </div>

      <div className="flex gap-5 px-10 mt-5">
        <div className="bg-white rounded-xl p-4 shadow-sm w-[65%]">
          <div className="flex justify-between">
            <h2 className="text-lg font-semibold text-[#222C5F] mb-4">
              Proyeksi Penjualan
            </h2>
            <div class="inline-flex items-center gap-3">
              <label for="switch-component-on" class="text-slate-600 text-sm cursor-pointer">Rp</label>
            
              <div class="relative inline-block w-11 h-5">
                <input value={dataType} onChange={(e) => setDataType(e.target.checked ? 'kg' : 'rp')} id="switch-component-on" type="checkbox" class="peer appearance-none w-11 h-5 bg-[#2e7bff] rounded-full checked:bg-[#222C5F] cursor-pointer transition-colors duration-300" />
                <label for="switch-component-on" class="absolute top-0 left-0 w-5 h-5 bg-white rounded-full border border-slate-300 shadow-sm transition-transform duration-300 peer-checked:translate-x-6 peer-checked:border-slate-800 cursor-pointer">
                </label>
              </div>
            
              <label for="switch-component-on" class="text-slate-600 text-sm cursor-pointer">Kg</label>
            </div>
          </div>
          {dataType === 'kg' ? (
            <Chart data={typeOfReport === "monthly" ? salesDataTonnage : annualDataTonnage} />
          ) : (
            <SalesChart data={typeOfReport === "monthly" ? salesDataRevenue : annualDataRevenue} />
          )}
        </div>
        <div className="bg-white rounded-xl w-[35%] p-5">
          <div className="flex gap-3">
            <img src="/assets/trophy.png" alt="driver" className="w-[30px] h-[30px]" />
            <h2 className="text-lg font-semibold text-[#222C5F] mb-4">
              Performa Driver
            </h2>
          </div>
          <div>
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="text-xs text-[#222C5F] bg-[#EEEFFD]">
                  <th className="text-center">#</th>
                  <th className="text-left">Nama Driver</th>
                  <th className="text-center">Tonase (kg)</th>
                  <th className="text-center">Total Penjualan</th>
                </tr>
              </thead>
              <tbody>
                {
                  typeOfReport === "monthly" ? 
                    dataRecap.driver_performance?.map((item, idx) => (
                      <tr key={item.id}>
                        <td className="text-center">{
                          idx === 0 ? <img src="/assets/crown-gold.png" alt="driver" className="w-[20px] h-[20px] m-auto" /> : idx === 1 ? <img src="/assets/crown-silver.png" alt="driver" className="w-[20px] h-[20px] m-auto" /> : idx === 2 ? <img src="/assets/crown-bronze.png" alt="driver" className="w-[20px] h-[20px] m-auto" /> : idx+1
                          }
                        </td>
                        <td>{item.name}</td>
                        <td className="text-center">{item.tonage?.toLocaleString()}</td>
                        <td className="text-center">Rp {item.rp?.toLocaleString()}</td>
                      </tr>
                    )) :
                    annualRecap.driver_performance?.map((item, idx) => (
                    <tr key={item.id}>
                      <td className="text-center">{
                        idx === 0 ? <img src="/assets/crown-gold.png" alt="driver" className="w-[20px] h-[20px] m-auto" /> : idx === 1 ? <img src="/assets/crown-silver.png" alt="driver" className="w-[20px] h-[20px] m-auto" /> : idx === 2 ? <img src="/assets/crown-bronze.png" alt="driver" className="w-[20px] h-[20px] m-auto" /> : idx+1
                        }
                      </td>
                      <td>{item.name}</td>
                      <td className="text-center">{item.tonage?.toLocaleString()}</td>
                      <td className="text-center">Rp {item.rp?.toLocaleString()}</td>
                    </tr>
                  ))
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesReport;