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
          <Route path='/get-started' element={<AuthPage />} />
          <Route
            path='/'
            element={
              <ProtectedRoute>
                <Entry />
              </ProtectedRoute>
            }
          />

          <Route
            path='/boards'
            element={
              <ProtectedRoute>
                <BoardsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path='/boards/:id'
            element={
              <ProtectedRoute>
                <BoardPage />
              </ProtectedRoute>
            }
          />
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
