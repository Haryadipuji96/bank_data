"use client";
import { createContext, useContext, ReactNode, useState } from "react";

type User = {
  name: string;
  avatar: string;
  email: string;
  alamat: string;
  telepon: string;
};

const dummyUser: User = {
  name: "Puji Haryadi",
  avatar: "https://i.pravatar.cc/100",
  email: "pujiharyadi@example.com",
  alamat: "jakarta",
  telepon: "08123456789",
};

type UserContextType = {
  user: User;
  updateUser: (data: Partial<User>) => void;
};

const UserContext = createContext<UserContextType>({
  user: dummyUser,
  updateUser: () => {},
});

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User>(dummyUser);

  const updateUser = (data: Partial<User>) => {
    const updated = { ...user, ...data };
    setUser(updated);

    // sementara belum ada API, kita simpan ke localStorage
    localStorage.setItem("user", JSON.stringify(updated));
    console.log("Update user:", updated);
  };

  return (
    <UserContext.Provider value={{ user, updateUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
