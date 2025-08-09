import React from 'react'
import Hero from '../Hero';
import Homecards from '../Homecards';import JobListings from '../JobListings';
import ViewAllJobs from '../ViewAllJobs';



   

const HomePage = () => {
  return <>
    
    <Hero />
    <Homecards />
    <JobListings isHome={true} />
    <ViewAllJobs />
  </>
}

export default HomePage