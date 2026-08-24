import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css';
import MainLayout from './layouts/MainLayout.jsx';
import Home from './pages/Homepage';
import Projects from './pages/Projects';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <div>404</div>,
    children: [
      { index: true, element: <Home /> },
      { path: 'projects', element: <Projects /> },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
