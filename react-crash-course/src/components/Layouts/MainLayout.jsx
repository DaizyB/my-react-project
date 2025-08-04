import React from 'react'
import { Outlet } from 'react-router-dom';
import Navbar from '../Navbar';
import JobListings from '../jobListings';
import ViewAllJobs from '../ViewAllJobs';



const MainLayout = () => {
  return (
    <>
    <Navbar />
    <Outlet />
    <JobListings />
    <ViewAllJobs />
    </>
  )
}

export default MainLayout