import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {createBrowserRouter, Navigate, RouterProvider} from "react-router";
import Board from "./pages/board/board.tsx";
import List from "./pages/list/list.tsx";

const router = createBrowserRouter([
    {
        path: "/",
        Component: App, // Persistent layout (Sidebar + Outlet)
        children: [
            {index: true, element: <Navigate to="/board" replace/>}, // Redirect "/" -> "/board"
            {path: "board", Component: Board},
            {path: "list", Component: List},
            {path: "calendar", element: <Navigate to="/board" replace/>},
            {path: "notes", element: <Navigate to="/board" replace/>},
        ],
    },
]);

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <RouterProvider router={router}/>
    </StrictMode>,
)
