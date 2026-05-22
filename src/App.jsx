import React, { useReducer, useState } from "react";


let initialState = {
  count:0,
  input:"",
  currentUser:""
}


function reducer(state,action){
  switch(action.type){
    case "increment":
      return {...state,count:state.count+1}
    case "decremnt":
      return {...state,count:state.count-1}
    case "reset":
      return {...state,count:0}
    case "setInput":
      return {...state,input:action.payload}
    case "setUser":
      return {...state,currentUser:state.input}

  }

}


const App = () => {
  let [state,dispatch] = useReducer(reducer,initialState)
  
  return (
    <div className="flex flex-col items-center">
      <h2>{state.count}</h2>
      <div className="flex gap-7">
      <button className="border px-3 my-2" onClick={() =>dispatch({type:"increment"})}>+</button>
      <button className="border px-3 my-2" onClick={() =>dispatch({type:"decremnt"})}>-</button>
      <button className="border px-3 my-2" onClick={() =>dispatch({type:"reset"})}>0</button>
      </div>
      <label >Name:

      <input type="text" value={state.input} onChange={(e) => dispatch({type:"setInput",payload:e.target.value})} className="border mx-2" />
      </label>
      <button className="border mt-4 px-2 rounded-md" onClick={() =>dispatch({type:"setUser"})}>Login</button>
      {
        state.currentUser && <h2>Welocme user,{state.currentUser}</h2>
      }
    </div>
  );
};

export default App;
