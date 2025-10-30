import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppPage } from "../layout/page";
import { AuthPage } from "../../features/auth/ui/page";
import { BoardsPage } from "../../features/boards/ui/page";
import { BoardPage } from "../../features/board/ui/page";
import { Entry } from "./Entry";
import { ProtectedRoute } from "./ProtectedRoute";
import { Bounce, ToastContainer } from "react-toastify";

export const RouterProvider = () => {
  return (
    <BrowserRouter>
      <AppPage>
        <Routes>
          <Route path='/login' element={<AuthPage />} />
          <Route
            path='/'
            element={
              <ProtectedRoute>
                <Entry />
              </ProtectedRoute>
            }
          />

          <Route path='/boards' Component={BoardsPage} />
          <Route path='/boards/:id' Component={BoardPage} />
        </Routes>
        <ToastContainer
          position='top-right'
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme='light'
          transition={Bounce}
        />
      </AppPage>
    </BrowserRouter>
  );
};
