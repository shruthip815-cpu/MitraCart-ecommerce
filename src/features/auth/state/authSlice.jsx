import { createSlice } from "@reduxjs/toolkit";
import { hydrateUserAction, loginUserAction, logOutUserAction, registerUserAction } from "./authAction";

const authSlice=createSlice({
    name:"auth",
    initialState:{
        user:null,
        isloading:false
    },
   reducers:{},
   extraReducers:(builder)=>{
      builder.addCase(registerUserAction.pending,(state,action)=>{
        state.isloading=true
      }).addCase(registerUserAction.fulfilled,(state,action)=>{
        state.user=action.payload
        state.isloading=false
      }).addCase(registerUserAction.rejected,(state,action)=>{
        state.isloading=false
      }).addCase(loginUserAction.pending,(state,action)=>{
        state.isloading=true
      }).addCase(loginUserAction.fulfilled,(state,action)=>{
        state.user=action.payload
        state.isloading=false
      }).addCase(loginUserAction.rejected,(state,action)=>{
        state.isloading=false
      }).addCase(hydrateUserAction.pending,(state,action)=>{
        state.isloading=true
      }).addCase(hydrateUserAction.fulfilled,(state,action)=>{
        state.user=action.payload
        state.isloading=false
      }).addCase(hydrateUserAction.rejected,(state,action)=>{
        state.isloading=false
      }).addCase(logOutUserAction.pending,(state,action)=>{
        state.isloading=true
      }).addCase(logOutUserAction.fulfilled,(state,action)=>{
        state.user=null
        state.isloading=false
      }).addCase(logOutUserAction.rejected,(state,action)=>{
        state.isloading=false
      })
   }
})

export default authSlice.reducer