import {createBrowserRouter, Navigate,} from "react-router-dom";
import {App} from "../App.tsx";
import {Error404} from "../components/pages/Error404.tsx";
import {Adidas} from "../components/pages/Adidas.tsx";
import {Puma} from "../components/pages/Puma.tsx";
import {Abibas} from "../components/pages/Abibas.tsx";
import {Prices} from "../components/pages/Prices.tsx";
import {Model} from "../components/pages/Model.tsx";
import {PATH} from "./paths.ts";
import {ProtectedPage} from "../components/pages/ProtectedPage.tsx";
import {ProtectedRoute} from "./ProtectedRoute.tsx";
import {Login} from "../components/pages/Login.tsx";

// const PATH = {
//     ADIDAS: '/adidas',
//     PUMA: '/puma',
//     ABIBAS: '/abibas',
//     PRICES: '/prices',
//     MODEL: '/:model/:id',
//     ERROR: '/error',
// } as const

export const router = createBrowserRouter([
    {
        path: "/",
        element: <App/>,
        errorElement: <Navigate to={PATH.ERROR}/>,
        children: [
            {
                path: PATH.ADIDAS,
                element: <Adidas/>,
            },
            {
                path: PATH.PUMA,
                element: <Puma/>,
            },
            {
                path: PATH.ABIBAS,
                element: <Abibas/>,
            },
            {
                path: PATH.PRICES,
                element: <Prices/>,
            },
            {
                path: PATH.ERROR,
                element: <Error404/>,
            },
            {
                path: PATH.MODEL,
                element: <Model/>,
            }, {
                path: PATH.PROTECTED_PAGE,
                element: (
                    <ProtectedRoute>
                        <ProtectedPage/>
                    </ProtectedRoute>
                )
            },
            {
                path: PATH.LOGIN,
                element: <Login/>,
            },
        ]
    }
]);

// createRoot(document.getElementById("root")).render(
//     <RouterProvider router={router}/>
// );
