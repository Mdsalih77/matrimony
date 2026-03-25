import React from 'react';
import UserReg from './UserReg';
import { Route, Routes } from 'react-router-dom';
import Userregister from './Userregister';
import Userdetail from './Userdetail';
import UserDetails from './UserDetails';
import Useroccupation from './Useroccupation';
import Marriage from './Marriage';
import Religion from './Religion';
import Header from './Header';
import Home from './Home';
import Reg from './Reg';
import UserData from './UserData';
import Dashboard from './Dashboard';
import Slidebar from './Slidebar';
import Adminlogin from './Adminlogin';

function App() {
  return (
    <>
      <Routes>
        <Route path='/userlogin' element={<UserReg />}></Route>
        <Route path='/' element={<Userregister />}></Route>
        <Route path='/Userdetail' element={<Userdetail />}></Route>
        <Route path='/UserDetails' element={<UserDetails />}></Route>
        <Route path='/Useroccupation' element={<Useroccupation />}></Route>
        <Route path='/Marriage' element={<Marriage />}></Route>
        <Route path='/Religion' element={<Religion />}></Route>
        <Route path='/Header' element={<Header />}></Route>
        <Route path='/Home' element={<Home />}></Route>
        <Route path='/Reg' element={<Reg />}></Route>
        <Route path='/UserData' element={<UserData />}></Route>
        <Route path='/Dashboard' element={<Dashboard />}></Route>
        <Route path='/Slidebar' element={<Slidebar />}></Route>
        <Route path='/Adminlogin' element={<Adminlogin />}></Route>
      </Routes>

    </>

  );
}

export default App;
