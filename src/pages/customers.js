import React, { useState, useEffect } from "react";
import NavBar from "../components/Navbar";
import {getCustomers, updateCustomer, addCustomer, deleteCustomer} from "../api/index"
import Swal from "sweetalert2";

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [activeRow, setActiveRow] = useState(null);
  const [editModal, setEditModal] = useState(false);
  const [addModal, setAddModal] = useState(false);
  const [editData, setEditData] = useState([])
  const [discountType, setDiscountType] = useState("discount");
  const [discount, setDiscount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [newCustomer, setNewCustomer] = useState({
    name: "",
    address: "",
    discount: 0
  });

  const clearState = () => {
    setActiveRow(null);
    setEditData([]);
    setNewCustomer({
      name: "",
      address: "",
      discount: 0
    });
    setDiscountType("discount");
    setDiscount(0);
  }

  const handleUpdate = async () => {
    try {
      const res = await updateCustomer(editData.id, editData.name, editData.address, discountType === "discount" ? discount * -1 : discount);

      Swal.fire({
        icon: "success",
        title: "Berhasil",
        text: res.data.message,
        confirmButtonColor: "#222C5F",
        timer: 700,
        showConfirmButton: false
      });

      setFilteredCustomers((prev) => 
        prev.map((row) =>
          row.id === editData.id
        ? { 
            ...row, 
            name: editData.name, 
            address: editData.address, 
            discount: discountType === "discount" ? discount * -1 : discount 
          } 
        : row)
      );

      setEditData([]);
      setEditModal(false);
      setDiscountType("discount");
      setDiscount(0);
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: "error",
        text: "Gagal memperbarui data pelanggan. Silakan coba lagi.",
      });
    }
  }

  const handleAdd = async () => {
    try {
      const res =await addCustomer(newCustomer.name, newCustomer.address, discountType === "discount" ? discount * -1 : discount);
  
      Swal.fire({
        icon: "success",
        title: "Berhasil",
        text: res.data.message,
        confirmButtonColor: "#222C5F",
        timer: 700,
        showConfirmButton: false
      });
  
      setCustomers((prev) => [
        ...prev,
        {
          id: res.data.data.id,
          name: newCustomer.name,
          address: newCustomer.address,
          discount: discountType === "discount" ? discount * -1 : discount
        }
      ]);

      setFilteredCustomers((prev) => [
        ...prev,
        {
          id: res.data.data.id,
          name: newCustomer.name,
          address: newCustomer.address,
          discount: discountType === "discount" ? discount * -1 : discount
        }
      ]);

      setNewCustomer({
        name: "",
        address: "",
        discount: 0
      });
      setAddModal(false);
      setDiscountType("discount");
      setDiscount(0);
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: "error",
        text: "Gagal menambahkan data pelanggan. Silakan coba lagi.",
      });
    }
  }

  const handleDelete = async (id) => {
    try {
      const result = await Swal.fire({
        title: "Hapus data?",
        text: "Data yang dihapus tidak bisa dikembalikan",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#222C5F",
        confirmButtonText: "Hapus",
        cancelButtonText: "Batal",
        customClass: {
          popup: "rounded-xl w-[350px] text-sm"
        }
      });

      if (!result.isConfirmed) return;

      const res = await deleteCustomer(id);

      Swal.fire({
        icon: "success",
        title: "Data Berhasil Dihapus",
        text: res.data.message,
        confirmButtonColor: "#222C5F",
        timer: 700,
        showConfirmButton: false
      });

      setCustomers((prev) => prev.filter((customer) => customer.id !== id));
      setFilteredCustomers((prev) => prev.filter((customer) => customer.id !== id));
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: "error",
        text: "Gagal menghapus data pelanggan. Silakan coba lagi.",
      });
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getCustomers();
        setCustomers(response.data.data);
        setFilteredCustomers(response.data.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const filtered = customers.filter((row) =>
      row.name.toLowerCase().includes(searchQuery.toLowerCase()))
    
    setFilteredCustomers(filtered);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

  return (
    <div>
      {/* EDIT MODAL */}
      <div className={`${editModal ? "flex" : "hidden"} fixed inset-0 z-50 items-center justify-center bg-black bg-opacity-50`}>
        <div className="text-center rounded-2xl bg-white p-8 shadow-lg">
          <h2 className="text-lg font-semibold mb-3">Edit Info Customer</h2>
          <div className="">
            <table className="text-left w-full">
              <tr className="mb-2">
                <td className="mb-2">NAMA</td>
                <td className="mb-2">:</td>
                <td className="mb-2"><input className="border border-[#383838] w-full rounded-md p-[2px] text-center" type="text" value={editData.name} onChange={(e) => setEditData({...editData, name: e.target.value})} /></td>
              </tr>
              <tr className="mb-2">
                <td className="mb-2">ALAMAT</td>
                <td className="mb-2">:</td>
                <td className="mb-2"><input className="border border-[#383838] w-full rounded-md p-[2px] text-center" type="text" value={editData.address} onChange={(e) => setEditData({...editData, address: e.target.value})} /></td>
              </tr>
              <tr>
                <td className="mb-2">SET</td>
                <td className="mb-2">:</td>
                <select
                  className="border border-[#383838] w-full rounded-md p-[2px] text-center"
                  value={discountType}
                  onChange={(e) => setDiscountType(e.target.value)}
                >
                  <option value="discount">DISCOUNT</option>
                  <option value="markup">MARK UP</option>
                </select>
              </tr>
              <tr className="mb-2">
                <td className="mb-2">NOMINAL</td>
                <td className="mb-2">:</td>
                <td className="mb-2">
                  <input
                    className="border border-[#383838] w-full rounded-md p-[2px] text-center"
                    type="number"
                    value={discount}
                    onChange={(e) => setDiscount(e.target.value)}
                  />
                </td>
              </tr>
            </table>
            <div>
              <button onClick={() => handleUpdate(activeRow)} className="bg-[#222C5F] text-white px-3 h-[40px] rounded-xl font-semibold mt-5 mr-5 w-[150px]">Simpan</button>
              <button onClick={() => {setEditModal(false); clearState()}} className="bg-[#FFC91B] text-[#393939] px-3 h-[40px] rounded-xl font-semibold mt-5 w-[150px]">Batal</button>
            </div>
          </div>
        </div>
      </div>

      {/* ADD DATA MODAL */}
      <div className={`${addModal ? "flex" : "hidden"} fixed inset-0 z-50 items-center justify-center bg-black bg-opacity-50`}>
        <div className="text-center rounded-2xl bg-white p-8 shadow-lg">
          <h2 className="text-lg font-semibold mb-3">Tambah Data Customer</h2>
          <div className="">
            <table className="text-left w-full">
              <tr className="mb-2">
                <td className="mb-2">NAMA</td>
                <td className="mb-2">:</td>
                <td className="mb-2"><input className="border border-[#383838] w-full rounded-md p-[2px] text-center" type="text" value={newCustomer.name} onChange={(e) => setNewCustomer({...newCustomer, name: e.target.value})} /></td>
              </tr>
              <tr className="mb-2">
                <td className="mb-2">ALAMAT</td>
                <td className="mb-2">:</td>
                <td className="mb-2"><input className="border border-[#383838] w-full rounded-md p-[2px] text-center" type="text" value={newCustomer.address} onChange={(e) => setNewCustomer({...newCustomer, address: e.target.value})} /></td>
              </tr>
              <tr>
                <td className="mb-2">SET</td>
                <td className="mb-2">:</td>
                <select
                  className="border border-[#383838] w-full rounded-md p-[2px] text-center"
                  value={discountType}
                  onChange={(e) => setDiscountType(e.target.value)}
                >
                  <option value="discount">DISCOUNT</option>
                  <option value="markup">MARK UP</option>
                </select>
              </tr>
              <tr className="mb-2">
                <td className="mb-2">NOMINAL</td>
                <td className="mb-2">:</td>
                <td className="mb-2">
                  <input
                    className="border border-[#383838] w-full rounded-md p-[2px] text-center"
                    type="number"
                    value={discount}
                    onChange={(e) => setDiscount(e.target.value)}
                  />
                </td>
              </tr>
            </table>
            <div>
              <button onClick={() => handleAdd()} className="bg-[#222C5F] text-white px-3 h-[40px] rounded-xl font-semibold mt-5 mr-5 w-[150px]">Simpan</button>
              <button onClick={() => {setAddModal(false); clearState()}} className="bg-[#FFC91B] text-[#393939] px-3 h-[40px] rounded-xl font-semibold mt-5 w-[150px]">Batal</button>
            </div>
          </div>
        </div>
      </div>

      <NavBar />
      <div className="px-10 mt-5 text-[#505050]">
        <h1 className="text-2xl font-bold">Customers</h1>
        <p className="text-lg">Kelola data pelanggan dan ketentuan harga.</p>
      </div>
      <div className="px-10 mt-5 text-[#505050] flex justify-between">
        <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Cari pelanggan..." className="border border-[#696969] rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        <button onClick={() => setAddModal(true)} className="bg-[#222C5F] text-white font-semibold px-6 rounded-xl">TAMBAH DATA</button>
      </div>
      <div className="h-[70vh] mt-5 px-10 overflow-y-auto rounded-xl">
        <table className="w-full table-fixed border-separate border-spacing-x-2 border-spacing-y-2">
          <colgroup>
            <col className="w-[10%]" />
            <col className="w-[30%]" />
            <col className="w-[20%]" />
            <col className="w-[10%]" />
            <col className="w-[10%]" />
            <col className="w-[10%]" />
            <col className="w-[10%]" />
          </colgroup>
          <thead>
            <tr>
              <th className="sticky top-0 z-20 bg-[#222C5F] text-white rounded-lg py-2">NO</th>
              <th className="sticky top-0 z-20 bg-[#222C5F] text-white rounded-lg py-2">NAMA</th>
              <th className="sticky top-0 z-20 bg-[#222C5F] text-white rounded-lg py-2">ALAMAT</th>
              <th className="sticky top-0 z-20 bg-[#222C5F] text-white rounded-lg py-2">DISCOUNT</th>
              <th className="sticky top-0 z-20 bg-[#222C5F] text-white rounded-lg py-2">MARK UP</th>
              <th className="sticky top-0 z-20 bg-[#222C5F] text-white rounded-lg py-2">EDIT</th>
              <th className="sticky top-0 z-20 bg-[#222C5F] text-white rounded-lg py-2">HAPUS</th>
            </tr>
          </thead>
          <tbody>
            {
              filteredCustomers?.map((customer, idx) => (
                <tr
                  className={`
                    ${
                      idx === activeRow
                        ? "bg-[#c2c2c2] hover:bg-[#c2c2c2]"
                        : "hover:bg-gray-200"
                    }
                    cursor-pointer text-[#4b4a4a]
                  `}
                  onClick={() => setActiveRow(idx)}
                >
                  <td className="text-center">{idx + 1}</td>
                  <td className="text-center">{customer.name.toUpperCase()}</td>
                  <td className="text-center">{customer.address.toUpperCase()}</td>
                  <td className="text-center">{customer.discount < 0 ? customer.discount * -1 : 0}</td>
                  <td className="text-center">{customer.discount > 0 ? customer.discount : 0 }</td>
                  <td className="text-center">
                    <button 
                      className="bg-[#3B82F6] text-white px-4 rounded-lg hover:bg-[#2563EB]"
                      onClick={() => 
                        {
                          setEditModal(true); 
                          setActiveRow(idx); 
                          setEditData(customer);
                        }}
                    >
                      Edit
                    </button>
                  </td>
                  <td className="text-center">
                    <button onClick={() => handleDelete(customer.id)} className="bg-[#EF4444] text-white px-4 rounded-lg hover:bg-[#DC2626]">
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Customers;