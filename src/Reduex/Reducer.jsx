import { createStore } from "redux";

const initalState = { value: 0 , showtoggle:false};

const CounterReducer = (state = initalState, action) => {
  if (action.type === "increment") {
    return { ...state, value: state.value + action.payload };
  }
  if (action.type === "discrement") {
    return { ...state, value: state.value - action.payload };
  }
  if(action.type==='toggle')
    {
      return{...state, showtoggle:!state.showtoggle}
    }
  return state;
};

export const store = createStore(CounterReducer);
