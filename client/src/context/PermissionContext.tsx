import { createContext, useContext, ReactNode } from "react";

// Permissions are string arrays, e.g. ["manage_users", "edit_grades"]
export type PermissionContextType = {
  permissions: string[];
};

const PermissionContext = createContext<PermissionContextType>({ permissions: [] });

export function PermissionProvider({ permissions, children }: { permissions: string[]; children: ReactNode }) {
  return (
    <PermissionContext.Provider value={{ permissions }}>
      {children}
    </PermissionContext.Provider>
  );
}

export function usePermissions() {
  return useContext(PermissionContext);
}
