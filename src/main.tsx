import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {createBrowserRouter, Navigate, RouterProvider} from "react-router";
import Board from "./components/board/board.tsx";

const router = createBrowserRouter([
    {
        path: "/",
        Component: App, // Persistent layout (Sidebar + Outlet)
        children: [
            {index: true, element: <Navigate to="/board" replace/>}, // Redirect "/" -> "/board"
            {path: "board", Component: Board},
            {path: "list", element: <div>List View</div>},
            {path: "calendar", element: <div>Calendar View</div>},
            {path: "notes", element: <div>Notes View</div>},
        ],
    },
]);

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <RouterProvider router={router}/>
    </StrictMode>,
)
