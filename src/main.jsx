import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Homepage from './pages/Homepage.jsx'
import ErrorPage from './pages/ErrorPage.jsx'
import AboutUs from './pages/AboutUs.jsx'
import Details from './components/Details.jsx'
import Pokemon from './components/Pokemon.jsx'
import PokemonDetails from './components/PokemonDetails.jsx'
import ContactUs from './pages/ContactUs.jsx'
import TodoList from './pages/TodoList.jsx'



const routers = createBrowserRouter([
  {
    element:<App/>,
    errorElement: <ErrorPage />,
    children:[
          /*{
            path: '/',
            element:<Homepage/>
          },*/
          /*{
            path: '/',
            element:<Pokemon/>
          },*/
          {
            path: '/',
            element:<TodoList/>
          },
          {
            path: '/:name',
            element:<PokemonDetails/>
          },

          {
            path: '/:id',
            element:<Details/>
          },
          {
            path: '/about-us',
            element:<AboutUs/>
          },
          {
            path: '/contact-us',
            element:<ContactUs/>
          }
    ]
  },
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
         <RouterProvider router={routers}/>
  </StrictMode>
)
