import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './layouts/Layout'
import HomePage from './pages/Home/HomePage'
import { lazy, Suspense } from 'react';

const AboutPage = lazy(() => import('./pages/About/AboutPage'));
const YouthPrograms = lazy(() => import('./pages/Youth/YouthProgramsPage'));
const CorporateSolutionsPage = lazy(() => import('./pages/Corporate/CorporateSolutionsPage'));
const ContactUsPage = lazy(() => import('./pages/Contact/ContactUsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const router = createBrowserRouter([
{
  path:'', element: <Layout/>, children: [
    {index:true, element: <HomePage/>},
    {path: 'home', element: <Navigate to={"/"}/>},
    {path: 'about', element: <AboutPage/>},
    {path: 'youth-programs', element: <YouthPrograms/>},
    {path: 'corporate-solutions', element: <CorporateSolutionsPage/>},
    {path: 'contact-us', element: <ContactUsPage/>},
    {path: '*', element: <NotFoundPage/>}
  ]
}
])

function App() {

  return (
    <>
      <Suspense>
        <RouterProvider router={router}></RouterProvider>
      </Suspense>
    </>
  )
}

export default App
