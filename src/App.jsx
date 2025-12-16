import React, { createContext, useState } from 'react'
import ComA from './components/ComA';
import ComB from './components/ComB';
import ComC from './components/ComC';
import ComD from './components/ComD';

export const myContext = createContext();

const App = () => {

  const [contextValue, setContextValue] = useState(0);
  const [name, setName] = useState("ReactJS");

  return (
    <div>
      <h1>App Component - {contextValue}</h1>
      <myContext.Provider value={[contextValue, setContextValue]}>
        <ComA />
        <ComB />
      </myContext.Provider>

      <myContext.Provider value={[name, setName]}>
        <ComC />
        <ComD />
      </myContext.Provider>


    </div>
  )
}

export default App
