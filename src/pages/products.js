import React, { useState, useEffect } from "react";
import NavBar from "../components/Navbar";
import {getProducts, updateProduct, addProduct, deleteCustomer} from "../api/index"
import Swal from "sweetalert2";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [activeRow, setActiveRow] = useState(null);
  const [editModal, setEditModal] = useState(false);
  const [addModal, setAddModal] = useState(false);
  const [editData, setEditData] = useState([])
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: "",
    weight: 0,
    price: 0
  });

  const clearState = () => {
    setActiveRow(null);
    setEditData([]);
    setNewProduct({
      name: "",
      weight: 0,
      price: 0
    });
  }

  const handleUpdate = async () => {
    try {
      const res = await updateProduct(editData.id, editData.name, editData.weight, editData.price);

      Swal.fire({
        icon: "success",
        title: "Berhasil",
        text: res.data.message,
        confirmButtonColor: "#222C5F",
        timer: 700,
        showConfirmButton: false
      });

      setFilteredProducts((prev) => 
        prev.map((row) =>
          row.id === editData.id
        ? { 
            ...row, 
            name: editData.name, 
            weight: editData.weight, 
            price: editData.price
          } 
        : row)
      );

      setEditData([]);
      setEditModal(false);
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: "error",
        text: "Gagal memperbarui data produk. Silakan coba lagi.",
      });
    }
  }

  const handleAdd = async () => {
    try {
      const res =await addProduct(newProduct.name, newProduct.weight, newProduct.price);
  
      Swal.fire({
        icon: "success",
        title: "Berhasil",
        text: res.data.message,
        confirmButtonColor: "#222C5F",
        timer: 700,
        showConfirmButton: false
      });
  
      setProducts((prev) => [
        ...prev,
        {
          name: newProduct.name,
          weight: newProduct.weight,
          price: newProduct.price
        }
      ]);

      setFilteredProducts((prev) => [
        ...prev,
        {
          name: newProduct.name,
          weight: newProduct.weight,
          price: newProduct.price
        }
      ]);

      setNewProduct({
        name: "",
        weight: 0,
        price: 0
      });
      setAddModal(false);
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: "error",
        text: "Gagal menambahkan data produk. Silakan coba lagi.",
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

      setProducts((prev) => prev.filter((customer) => customer.id !== id));
      setFilteredProducts((prev) => prev.filter((product) => product.id !== id));
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: "error",
        text: "Gagal menghapus data produk. Silakan coba lagi.",
      });
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getProducts();
        setProducts(response.data.data);
        setFilteredProducts(response.data.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const filtered = products.filter((row) =>
      row.name.toLowerCase().includes(searchQuery.toLowerCase()))
    
    setFilteredProducts(filtered);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

  return (
    <div>
      {/* EDIT MODAL */}
      <div className={`${editModal ? "flex" : "hidden"} fixed inset-0 z-50 items-center justify-center bg-black bg-opacity-50`}>
        <div className="text-center rounded-2xl bg-white p-8 shadow-lg">
          <h2 className="text-lg font-semibold mb-3">Edit Info Product</h2>
          <div className="">
            <table className="text-left w-full">
              <tr className="mb-2">
                <td className="mb-2">NAMA</td>
                <td className="mb-2">:</td>
                <td className="mb-2"><input className="border border-[#383838] w-full rounded-md p-[2px] text-center" type="text" value={editData.name} onChange={(e) => setEditData({...editData, name: e.target.value})} /></td>
              </tr>
              <tr className="mb-2">
                <td className="mb-2">BERAT</td>
                <td className="mb-2">:</td>
                <td className="mb-2"><input className="border border-[#383838] w-full rounded-md p-[2px] text-center" type="text" value={editData.weight} onChange={(e) => setEditData({...editData, weight: e.target.value})} /></td>
              </tr>
              <tr>
                <td className="mb-2">HARGA</td>
                <td className="mb-2">:</td>
                <td className="mb-2"><input className="border border-[#383838] w-full rounded-md p-[2px] text-center" type="text" value={editData.price} onChange={(e) => setEditData({...editData, price: e.target.value})} /></td>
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
          <h2 className="text-lg font-semibold mb-3">Tambah Data Product</h2>
          <div className="">
            <table className="text-left w-full">
              <tr className="mb-2">
                <td className="mb-2">NAMA</td>
                <td className="mb-2">:</td>
                <td className="mb-2"><input className="border border-[#383838] w-full rounded-md p-[2px] text-center" type="text" value={newProduct.name} onChange={(e) => setNewProduct({...newProduct, name: e.target.value})} /></td>
              </tr>
              <tr className="mb-2">
                <td className="mb-2">BERAT</td>
                <td className="mb-2">:</td>
                <td className="mb-2"><input className="border border-[#383838] w-full rounded-md p-[2px] text-center" type="text" value={newProduct.weight} onChange={(e) => setNewProduct({...newProduct, weight: e.target.value})} /></td>
              </tr>
              <tr className="mb-2">
                <td className="mb-2">HARGA</td>
                <td className="mb-2">:</td>
                <td className="mb-2">
                  <input
                    className="border border-[#383838] w-full rounded-md p-[2px] text-center"
                    type="number"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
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
        <h1 className="text-2xl font-bold">Products</h1>
        <p className="text-lg">Kelola data produk dan ketentuan harga.</p>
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
            <col className="w-[20%]" />
            <col className="w-[10%]" />
            <col className="w-[10%]" />
          </colgroup>
          <thead>
            <tr>
              <th className="sticky top-0 z-20 bg-[#222C5F] text-white rounded-lg py-2">NO</th>
              <th className="sticky top-0 z-20 bg-[#222C5F] text-white rounded-lg py-2">NAMA PRODUK</th>
              <th className="sticky top-0 z-20 bg-[#222C5F] text-white rounded-lg py-2">BERAT</th>
              <th className="sticky top-0 z-20 bg-[#222C5F] text-white rounded-lg py-2">HARGA</th>
              <th className="sticky top-0 z-20 bg-[#222C5F] text-white rounded-lg py-2">EDIT</th>
              <th className="sticky top-0 z-20 bg-[#222C5F] text-white rounded-lg py-2">HAPUS</th>
            </tr>
          </thead>
          <tbody>
            {
              filteredProducts?.map((product, idx) => (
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
                  <td className="text-center">{product.name}</td>
                  <td className="text-center">{product.weight}</td>
                  <td className="text-center">{product.price}</td>
                  <td className="text-center">
                    <button 
                      className="bg-[#3B82F6] text-white px-4 rounded-lg hover:bg-[#2563EB]"
                      onClick={() => 
                        {
                          setEditModal(true); 
                          setActiveRow(idx); 
                          setEditData(product);
                        }}
                    >
                      Edit
                    </button>
                  </td>
                  <td className="text-center">
                    <button onClick={() => handleDelete(product.id)} className="bg-[#EF4444] text-white px-4 rounded-lg hover:bg-[#DC2626]">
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

export default Products;