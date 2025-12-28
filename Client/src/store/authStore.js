import { create } from "zustand";

const useAuthStore = create((set)=> ({

    isAuth : !!localStorage.getItem("token"),
    user :null,

    login : (token) =>{
        localStorage.setItem("token" , token);
        set({isAuth : true});
    },

    setUser : (user) => set({user}),

    logout : () => {
        localStorage.removeItem("token");
        set({isAuth:false});
    }


}))

export default useAuthStore;