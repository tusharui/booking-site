import React from 'react';
import AdminTable from './Components/AdminTable';
import { ToastContainer,toast } from 'react-toastify';
function App() {
  return (
    <div>
      <ToastContainer />
      <AdminTable />
    </div>
  );
}

export default App;
