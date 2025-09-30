"use client";
import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";

export default function FebiPage() {
  const [activeTab, setActiveTab] = useState("ekonomi"); // default tab
  const [openModal, setOpenModal] = useState(false);
  const [modalType, setModalType] = useState<"tambah" | "edit">("tambah");
  const [formData, setFormData] = useState({ nama: "", keterangan: "" });

  // buka modal tambah
  const handleTambah = () => {
    setModalType("tambah");
    setFormData({ nama: "", keterangan: "" });
    setOpenModal(true);
  };

  // buka modal edit (isi form dengan data lama)
  const handleEdit = (nama: string, keterangan: string) => {
    setModalType("edit");
    setFormData({ nama, keterangan });
    setOpenModal(true);
  };

  const handleSubmit = () => {
    if (modalType === "tambah") {
      console.log("Tambah data:", formData);
    } else {
      console.log("Edit data:", formData);
    }
    setOpenModal(false);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Fakultas Ekonomi dan Bisnis Islam
      </h1>

      {/* Tabs */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setActiveTab("ekonomi")}
          className={`px-4 py-2 rounded-lg font-medium ${
            activeTab === "ekonomi"
              ? "bg-orange-500 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Ekonomi Syariah
        </button>
        <button
          onClick={() => setActiveTab("fakultas")}
          className={`px-4 py-2 rounded-lg font-medium ${
            activeTab === "fakultas"
              ? "bg-orange-500 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Fakultas
        </button>
      </div>

      {/* Konten Tabel Ekonomi Syariah */}
      {activeTab === "ekonomi" && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Data Ekonomi Syariah</h2>
            <button
              onClick={handleTambah}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              + Tambah Data
            </button>
          </div>

          <table className="w-full border border-gray-300 rounded-lg overflow-hidden shadow">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="border px-4 py-2">No</th>
                <th className="border px-4 py-2">Nama</th>
                <th className="border px-4 py-2">Keterangan</th>
                <th className="border px-4 py-2 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-gray-50">
                <td className="border px-4 py-2">1</td>
                <td className="border px-4 py-2">Program A</td>
                <td className="border px-4 py-2">Keterangan A</td>
                <td className="border px-4 py-2 text-center space-x-2">
                  <button
                    onClick={() => handleEdit("Program A", "Keterangan A")}
                    className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                  >
                    <Pencil className="w-5 h-5" />
                  </button>
                  <button className="p-2 bg-red-500 text-white rounded hover:bg-red-600">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="border px-4 py-2">2</td>
                <td className="border px-4 py-2">Program B</td>
                <td className="border px-4 py-2">Keterangan B</td>
                <td className="border px-4 py-2 text-center space-x-2">
                  <button
                    onClick={() => handleEdit("Program B", "Keterangan B")}
                    className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                  >
                    <Pencil className="w-5 h-5" />
                  </button>
                  <button className="p-2 bg-red-500 text-white rounded hover:bg-red-600">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* --- Modal --- */}
      {openModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-white/40 backdrop-blur-sm z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-96">
            <h2 className="text-lg font-semibold mb-4 capitalize">
              {modalType === "tambah" ? "Tambah Data" : "Edit Data"}
            </h2>

            <div className="mb-3">
              <label className="block mb-1 text-sm font-medium">Nama</label>
              <input
                type="text"
                value={formData.nama}
                onChange={(e) =>
                  setFormData({ ...formData, nama: e.target.value })
                }
                className="w-full border px-3 py-2 rounded"
              />
            </div>

            <div className="mb-4">
              <label className="block mb-1 text-sm font-medium">Keterangan</label>
              <input
                type="text"
                value={formData.keterangan}
                onChange={(e) =>
                  setFormData({ ...formData, keterangan: e.target.value })
                }
                className="w-full border px-3 py-2 rounded"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setOpenModal(false)}
                className="px-4 py-2 bg-gray-300 rounded"
              >
                Batal
              </button>
              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-blue-500 text-white rounded"
              >
                {modalType === "tambah" ? "Simpan" : "Update"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
