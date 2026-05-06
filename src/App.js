// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { DataProvider } from "./context/DataContext";
import Layout from "./components/layouts/Layout";
import Dashboard from "./pages/Dashboard";
import NewIssue from "./pages/NewIssue";
import Capa from "./pages/Capa";
import Database from "./pages/Database";

function App() {
  return (
    <DataProvider>
      <Router>
        <Layout>
          <Routes>
            {/* exact "/" renders your dashboard */}
            <Route path="/" element={<Dashboard />} />

            {/* clicking "New Issue" → URL /new-issue → renders <NewIssue /> */}
            <Route path="/new-issue" element={<NewIssue />} />
            <Route path="/capa-main" element={<Capa />} />

            {/* Database import/upload page */}
            <Route path="/data-base" element={<Database />} />

            {/* add more routes here:
              <Route path="/request-capa" element={<RequestCAPA />} />
              <Route path="/process-issues" element={<ProcessIssues />} />
              …etc…
            */}
          </Routes>
        </Layout>
      </Router>
    </DataProvider>
  );
}

export default App;
