import { Route, Routes, useRoutes } from "react-router-dom";
import React from "react";
import { Footer, Header } from "./components/common";
import {
  HomePage,
} from "./RoutesMain";
const App = () => {
  const routes = useRoutes([
    {
      path: "/*",
      element: (
        <>
          <Header />
          <main className="main">
            <Routes>
              <Route path="/" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
        </>
      ),
    },
  ]);

  return <>{routes}</>;
};
export default App;
