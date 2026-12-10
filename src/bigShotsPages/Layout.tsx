import { Link, Outlet } from "react-router"

const Layout = () => {
  return (
    <>
      <nav>
        <Link to='/'>Home</Link>
        <Link to='/todos'>Todos</Link>
      </nav>
      <Outlet />
    </>
  )
}

export default Layout