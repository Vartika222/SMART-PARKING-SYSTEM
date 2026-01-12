import { BrowserRouter, Routes, Route } from "react-router-dom";

const TestPage = () => (
  <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
    <h1>Smart Parking Management System</h1>
    <p>System is loading...</p>
    <div style={{ marginTop: "20px" }}>
      <h2>Quick Stats</h2>
      <ul>
        <li>Total Vehicles: 413</li>
        <li>Capacity: 430</li>
        <li>Status: Normal</li>
        <li>Emergency Vehicles: 1</li>
      </ul>
    </div>
  </div>
);

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="*" element={<TestPage />} />
    </Routes>
  </BrowserRouter>
);

export default App;