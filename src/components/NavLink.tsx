import { NavLink as RouterLink, NavLinkProps } from "react-router-dom";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type AppNavLinkProps = NavLinkProps & {
  className?: string;
  activeClass?: string;
  pendingClass?: string;
};

const NavLink = forwardRef<HTMLAnchorElement, AppNavLinkProps>(
  ({ className, activeClass, pendingClass, ...props }, ref) => {
    return (
      <RouterLink
        ref={ref}
        {...props}
        className={({ isActive, isPending }) =>
          cn(className, isActive && activeClass, isPending && pendingClass)
        }
      />
    );
  },
);

NavLink.displayName = "NavLink";

export { NavLink };
