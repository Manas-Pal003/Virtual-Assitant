import { createRoot } from "react-dom/client";
import { AppRouter } from "./routes/AppRoutes";
import "./index.css";

createRoot(document.getElementById("root")!).render(<AppRouter />);
