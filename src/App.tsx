import { lazy, Suspense } from "react"
import Home from "./bigShotsPages/Home"
import { createBrowserRouter, RouterProvider } from "react-router"
import Layout from "./bigShotsPages/Layout"

const ReduxSyncTodos=lazy(()=>import('./bigShotsPages/ReduxSyncTodos'))

const router=createBrowserRouter([
  {
    path:'/',
    element:<Layout/>,
    children:[
      {
        index:true,
        element:<Home/>
      },
      {
        path:'todos',
        element:<ReduxSyncTodos/>
      }
    ]
  }
])

const App = () => {

  return (
    <>
      <Suspense fallback={<h1>Loading...</h1>}>
        <RouterProvider router={router}/>
      </Suspense>
    </>
  )
}

export default App