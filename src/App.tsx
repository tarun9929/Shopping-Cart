import React from "react";
import Appbar from "./Components/Navigation/Appbar";
import CardList from "./Components/Card/CardList";
import StoreProvider from "./Store/Store";
import { Routes, Route, BrowserRouter } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <StoreProvider
              children={
                <>
                  <Appbar />
                  <CardList />
                </>
              }
            />
          }
        />
        <Route path="*" element={<h1>Hi</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
