import { useContext } from "react";
import { ForexContext } from "./ForexContext";


export const useForex = () => {
  const context = useContext(ForexContext);
  if (!context) throw new Error("useForex must be used within ForexProvider");
  return context;
};
