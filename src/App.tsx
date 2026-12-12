// import { lazy, Suspense } from "react"
// import Home from "./bigShotsPages/Home"
// import { createBrowserRouter, RouterProvider } from "react-router"
// import Layout from "./bigShotsPages/Layout"
// import TodoWithJotai from "./bigShotsPages/TodoWithJotai"
// import AsyncTodoWithJotai from "./bigShotsPages/AsyncTodoWithJotai"
// import Products from "./bigShotsPages/Products"
// import TodoWithZustand from "./bigShotsPages/TodoWithZustand"
// import TodoWithRedux from "./bigShotsPages/TodoWithRedux"

import Home from "./bigShotsPages/Home"

// const ReduxSyncTodos=lazy(()=>import('./bigShotsPages/ReduxSyncTodos'))

// const router=createBrowserRouter([
//   {
//     path:'/',
//     element:<Layout/>,
//     children:[
//       {
//         index:true,
//         element:<Home/>
//       },
//       {
//         path:'todos',
//         element:<ReduxSyncTodos/>
//       },
//       {
//         path:'jotai-todo',
//         element:<TodoWithJotai/>
//       },
//       {
//         path:'jotai-async-todo',
//         element:<AsyncTodoWithJotai/>
//       },
//       {
//         path:'URLState-products',
//         element:<Products/>
//       },
//       {
//         path:'todo-zustand',
//         element:<TodoWithZustand/>
//       },
//       {
//         path:'todo-redux',
//         element:<TodoWithRedux/>
//       }
      
//     ]
//   }
// ])

// const App = () => {

//   return (
//     <>
//       <Suspense fallback={<h1>Loading...</h1>}>
//         <RouterProvider router={router}/>
//       </Suspense>
//     </>
//   )
// }

// export default App


const App = () => {
  return (
    <div>
      <Home/>
    </div>
  )
}

export default App