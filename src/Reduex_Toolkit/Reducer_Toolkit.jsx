import { createSlice, createStore } from "@reduxjs/toolkit"


const initalState ={value:0}

const CounterSlice= createSlice({

    name:"counter",
    initialState:initalState,
    reducers:{
        increese: (state,action)=>{
state.value+=1
        },
      decreese: (state,action)=>{
state.value-=1
        }
    }
})

export const store= createStore(CounterSlice.reducer)
export const {increese , decreese}=CounterSlice.actions
