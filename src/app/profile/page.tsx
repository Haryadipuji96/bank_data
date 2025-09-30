"use client";
import { useState } from "react";
import { useUser } from "@/context/UserContext";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function ProfilePage() {
  const { user, updateUser } = useUser();
  const router = useRouter();

  const [name, setName] = useState(user.name || "");
  const [email, setEmail] = useState(user.email || "");
  const [password, setPassword] = useState("");
  const [alamat, setAlamat] = useState(user.alamat || "");
  const [telepon, setTelepon] = useState(user.telepon || "");
  const [avatar, setAvatar] = useState(user.avatar || "");

  // Upload foto profil
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setAvatar(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  // Simpan perubahan
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const updatedUser = {
      ...user,
      name,
      email,
      alamat,
      telepon,
      avatar,
    };

    updateUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));

    alert("Profil berhasil diperbarui!");
    router.push("/Dashboard");
  };

  return (
    <div className="p-8 max-w-3xl mx-auto space-y-8">
      {/* Preview Profil */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white text-gray-800 rounded-2xl shadow-md p-6 flex flex-col items-center text-center"
      >
        <img
          src={avatar || "https://i.pravatar.cc/150"}
          alt="avatar"
          className="w-28 h-28 rounded-full border shadow-sm object-cover"
        />
        <h2 className="mt-4 text-2xl font-semibold">
          {name || "Pengguna Baru"}
        </h2>
        <p className="text-sm text-gray-600">{email || "Belum ada email"}</p>
        <p className="mt-1 text-sm text-gray-600">
          {alamat || "Alamat belum diisi"}
        </p>
        <p className="text-sm text-gray-600">
          {telepon || "Nomor telepon belum ada"}
        </p>
      </motion.div>

      {/* Form Edit Profil */}
      <motion.form
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-2xl p-6 space-y-6"
      >
        {/* Foto Profil */}
        <div className="flex flex-col items-center">
          <label className="mt-3 cursor-pointer bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition">
            Ganti Foto
            <input type="file" className="hidden" onChange={handleFileChange} />
          </label>
        </div>

        {/* Data Profil */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="font-medium">Nama</label>
            <input
              type="text"
              className="w-full border px-3 py-2 rounded"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="font-medium">Email</label>
            <input
              type="email"
              className="w-full border px-3 py-2 rounded"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="font-medium">Password</label>
            <input
              type="password"
              placeholder="Kosongkan jika tidak diganti"
              className="w-full border px-3 py-2 rounded"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div>
            <label className="font-medium">Telepon</label>
            <input
              type="text"
              className="w-full border px-3 py-2 rounded"
              value={telepon}
              onChange={(e) => setTelepon(e.target.value)}
            />
          </div>

          <div className="md:col-span-2">
            <label className="font-medium">Alamat</label>
            <textarea
              className="w-full border px-3 py-2 rounded"
              rows={3}
              value={alamat}
              onChange={(e) => setAlamat(e.target.value)}
            />
          </div>
        </div>

        {/* Tombol Simpan */}
        <div className="flex justify-center">
          <button
            type="submit"
            className="px-6 py-2 bg-gray-800 text-white rounded-lg shadow hover:bg-black transition"
          >
            Simpan Perubahan
          </button>
        </div>
      </motion.form>
    </div>
  );
}
