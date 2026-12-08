
import { create } from "zustand";

const useUserStore = create((set) => ({
    username: "",
    role: "",

    setUser: (username, role) =>set({username,role }),
    clearUser: () =>set({username: "",role: ""})
}));

export default useUserStore;
