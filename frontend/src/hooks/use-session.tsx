import { createContext,useContext } from "react";
export const SessionContext=createContext<boolean>(false);
export function useSignedIn(){return useContext(SessionContext);}
