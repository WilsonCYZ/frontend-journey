import { NavLink, Outlet } from "react-router-dom";

export default function App(){
  return (
    <>
        <nav className="nav">
          <NavLink to="/" end className={({isActive}) => (isActive ? 'active' : '')}>文章</NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>关于</NavLink>
        </nav>
        <Outlet />
    </>
  );
}