import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.scss";
import PageLayout from "./components/PageLayout";
import Login from "./pages/Login";
import { AnimatePresence } from "framer-motion";
import Devices from "./pages/Devices";
import Files from "./pages/Files";
import TataFotaForm from "./pages/TataFotaForm";
import Configs from "./pages/Configs";

function App() {
  return (
    <AnimatePresence mode="wait">
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <PageLayout>
                <Devices />
              </PageLayout>
            }
          />

          <Route path="/login" element={<Login />} />
          <Route
            path="/files/:deviceid"
            element={
              <PageLayout>
                <Files />
              </PageLayout>
            }
          />

          <Route
            path="/configs"
            element={
              <PageLayout>
                <Configs />
              </PageLayout>
            }
          />

          <Route
            path="/fota-form"
            element={
              <PageLayout>
                <TataFotaForm />
              </PageLayout>
            }
          />
        </Routes>
      </BrowserRouter>
    </AnimatePresence>
  );
}

export default App;
