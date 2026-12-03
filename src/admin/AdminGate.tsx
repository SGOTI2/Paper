import { useContext } from "react";
import { Link, Outlet, useLocation } from "react-router";
import { AuthContext } from "../auth/AuthWrapper";

export default function AdminGate() {
  const auth = useContext(AuthContext);
  const location = useLocation();

  return auth.claims?.admin ? (
    <div className="bg-gray-950 h-full">
      <nav className="w-full bg-black border-b border-red-500 py-4 px-6 flex gap-3">
        <Link
          className="text-2xl font-bold inline-flex justify-start items-center gap-3"
          to="/"
        >
          <img src="/favicon.svg" className="h-5" alt="PAPER Logo" />
          PAPER
        </Link>
        {location.pathname
          .split("/")
          .slice(1)
          .map((component, index) => (
            <>
              <h6 className="text-2xl text-red-500 italic">/</h6>
              <Link
                className="text-2xl font-bold"
                to={location.pathname
                  .split("/")
                  .slice(0, 2 + index)
                  .join("/")}
              >
                {(() => {
                  switch (component) {
                    case "admin":
                      return "Administration";
                    default:
                      return component.replace("_", " ");
                  }
                })()}
              </Link>
            </>
          ))}
      </nav>
      <Outlet />
    </div>
  ) : (
    <div className="flex-1 h-full flex items-center justify-center">
      <div className="flex gap-2">
        <h1 className="text-6xl font-bold tracking-wider">403</h1>
        <div className="flex flex-col justify-between mt-1">
          <h2 className="text-xl inline-block align-bottom">Forbidden</h2>
          <hr className="border-gray-500" />
          <Link to={"/"} className="text-blue-400">
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
