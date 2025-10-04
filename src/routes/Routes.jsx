import { createBrowserRouter } from 'react-router-dom';
import Roots from '../pages/Roots';
import NotFound from '../components/NotFound';
import Home from '../pages/Home';
import BookDetails from '../pages/BookDetails';

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Roots></Roots>,
    errorElement:<NotFound></NotFound>,
    children:[
        {
            index:true,
            path:"/",
            element: <Home></Home>,
        
        },
        {
          path:"/books/:id",
          loader:()=>fetch("/booksData.json"),
          hydrateFallbackElement: <p>loaddddddddd.....</p>,
          element:<BookDetails></BookDetails>
          
        }
    ]
   
  },
]);
