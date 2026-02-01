import React, { useReducer } from 'react'
import initialstage from './initialstage'
import Reducer from './Reducer'
import "./App.css"

const App = () => {
  const [state, dispatch] = useReducer(Reducer, initialstage)

  return (
    <div className="counter-container">
      <h1>{state.name}</h1>

      <div className="counter-box">
        <button className="btn" onClick={() => dispatch({ type: "SUB" })}>-</button>
        <span className="count">{state.count}</span>
        <button className="btn" onClick={() => dispatch({ type: "ADD" })}>+</button>
      </div>

      <button className="reset-btn" onClick={() => dispatch({ type: "RESET" })}>
        Reset
      </button>
    </div>
  )
}

export default App
