import React, { useContext } from 'react'
import { myContext } from '../App';

const ComB = () => {
    const [contextValue, setContextValue] = useContext(myContext);

  return (
    <div>
      ComB Component : {contextValue}
    </div>
  )
}

export default ComB
