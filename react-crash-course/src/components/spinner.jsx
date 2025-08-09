import React from 'react'
import { ClipLoader } from 'react-spinners/ClipLoader';

const override = {
  display:'block',
  margin:'100px auto',
};

const spinner = ({loading}) => {
  return (
   <ClipLoader 
  color={color}
        loading={loading}
        cssOverride={override}
       
 />
  )
}

export default spinner