import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card";
import IssuesCate from "./components/IssuesCate";
import TrendingIssues from "./components/TrendingIssues";
import Reportissues from "./components/Reportissues";
import { Routes, Route } from "react-router-dom";
import Admin from "./components/Admin";
import IssuesFeed from "./components/IssuesFeed";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Card />
              <IssuesCate />
              <TrendingIssues />
            </>
          }
        />
        <Route path="/report" element={<Reportissues />} />
        <Route path="/issu" element={<IssuesFeed />} />
        <Route path="/trending" element={<TrendingIssues />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
