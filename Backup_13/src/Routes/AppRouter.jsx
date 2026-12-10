import { createBrowserRouter } from 'react-router'
import Home from '../Pages/Home'
import Favourite from '../Pages/Favourite'
import Games from '../Pages/Games'
import MainLayout from '../Layout/MainLayout'
import { GamesDetailsLoader, GamesLoader } from '../Service/GamesLoader'
import GamesDeatils from '../Pages/GamesDeatils'
export const AppRouter = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        children: [
            {
                // path: 'home'
                index:true,
                element: <Home />,
                loader:GamesLoader,
                HydrateFallback: () => <p>Loading.......</p>
            },
            {
                path: 'favourite',
                element: <Favourite />
            },
            {
                path: 'games',
                element: <Games />
            },
            {
                path:'gamesDetails/:id',
                element:<GamesDeatils/>,
                loader: GamesDetailsLoader,
                HydrateFallback: () => <p>Loading.......</p>
            }
        ]
    }
])