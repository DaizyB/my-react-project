import {Route, createBrowserRouter, createRoutesFromElements, RouterProvider} from 'react-router-dom';
import MainLayout from './components/Layouts/MainLayout';
import HomePage from './components/pages/HomePage';
import JobsPage from './components/pages/JobsPage';
import JoBNotFound from './components/pages/JoBNotFound';
import JobPage from './components/pages/JobPage';
const router = createBrowserRouter(
  createRoutesFromElements( 
    <Route path='/' element= {<MainLayout />} >
   <Route index element= {<HomePage />} />
  <Route path='/jobs' element ={<JobsPage />} />

  <Route path='/jobs/:id' element ={<JobPage />} />
   <Route path='*' element ={<JoBNotFound />} />

   </Route>
  )
);


const App = () => {

  return <RouterProvider router={router} />;
}

export default App