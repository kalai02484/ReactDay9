import React, { useContext } from "react";
import { myContext } from "../App";
import ComB from "./ComB";

const ComA = () => {
  const [contextValue, setContextValue] = useContext(myContext);

  return (
    <div>
      <p>ComA Component : {contextValue} </p>
       <button className="bg-red-500 p-4 rounded-md " onClick={() => setContextValue(contextValue + 1)}>
        Increment
      </button>
      <ComB />
    </div>
  );
};

export default ComA;
