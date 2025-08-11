import React from 'react'
import {useParams} from 'react-router-dom';


const JobPage = () => {
  const {id} = useParams();
    return 
};

const jobLoader = async ({params})=>{
  const res = await fetch(`/api/jobs/${params.id}`);
  const data = await res.json();
  return data;
};
export default JobPage