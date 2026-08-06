import { Outlet, Link } from "react-router-dom";
import { Logo } from "./Logo";
import { ToastContainer } from "../ui/ToastContainer";

/** Minimal chrome for sign-in/sign-up/workflow screens where focus matters more than nav. */
export function FocusLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex items-center justify-center border-b border-[var(--color-border)] px-4 py-4">
        <Link to="/" aria-label="Cirql home">
          <Logo />
        </Link>
      </div>
      <div className="flex flex-1 flex-col">
        <Outlet />
      </div>
      <ToastContainer />
    </div>
  );
}
