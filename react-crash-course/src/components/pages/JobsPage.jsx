import React from 'react'
import { useEffect,useState } from 'react';
import JobListings from '../JobListings';

const JobsPage = () => {
 const [jobs,setJobs] = useState();

  useEffect(()=>{ 
    fetch ("http://localhost:8000/jobs")
    .then((res) =>res.json())
      .then((data) =>{setJobs(data.jobs)})
        .catch((err) => console.error(err));
  }, []);
  return (
   <section className="bg-blue-50 px-4 py-6">
    <JobListings jobs={jobs} />
   </section>
  )
}

export default JobsPage