import { Link, Outlet } from "react-router"

const Layout = () => {
  return (
    <>
      <nav>
        <Link to='/'>Home</Link>
        <Link to='/todos'>Todos</Link>
        <Link to='/jotai-counter'>jotai</Link>
        <Link to='/jotai-todo'>TodoJotai</Link>
        <Link to='/jotai-async-todo'>AsyncTodoJotai</Link>
      </nav>
      <Outlet />
    </>
  )
}

export default Layout