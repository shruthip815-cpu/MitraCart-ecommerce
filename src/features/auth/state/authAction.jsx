import {createUserWithEmailAndPassword,onAuthStateChanged,signInWithEmailAndPassword, signOut, updateProfile} from "firebase/auth"
import { auth } from "../../../config/firebaseAuth"
import { createAsyncThunk } from "@reduxjs/toolkit"

export const  registerUserAction=createAsyncThunk("auth/register",
    async({email,password,name},ThunkApi)=>{
    try {
        let res=await createUserWithEmailAndPassword(auth,email,password)
        await updateProfile(res.user,{
            displayName:name
        })
        
        return {
            uid: res.user.uid,
            email: res.user.email,
            displayName: res.user.displayName
         };
      
    } catch (error) {
       return ThunkApi.rejectWithValue(error.message)
    }
}
)

export const  loginUserAction=createAsyncThunk("auth/login",
    async({email,password},ThunkApi)=>{
    try {
        let res=await signInWithEmailAndPassword(auth,email,password)
        console.log("success")
        return {
            uid:res.user.uid,
            email:res.user.email,
           displayName: res.user.displayName
        }
    } catch (error) {
      return  ThunkApi.rejectWithValue(error.message)
    }
}
)

export const  hydrateUserAction=createAsyncThunk("auth/hydrateUser",
    async(_,ThunkApi)=>{
    try {
       const user=await new Promise((resolve)=>{
        const unsubscribe=onAuthStateChanged(auth,(user)=>{
            unsubscribe();
            resolve(user);
        })
       })
       if(!user) return null;
       return {
        uid:user.uid,
        email:user.email,
        displayName:user.displayName
       }
    } catch (error) {
      return  ThunkApi.rejectWithValue("InValid user credentials")
    }
}
)


export const logOutUserAction=createAsyncThunk("auth/logout",async(_,ThunkApi)=>{
    try {
        await (signOut(auth))
        return null
    } catch (error) {
      return  ThunkApi.rejectWithValue(error.message)
    }
})