import React from 'react';
import logo from './logo.svg';
import UserReg from './UserReg';
import { Route, Routes } from 'react-router-dom';
import Userregister from './Userregister';
import Userdetail from './Userdetail';
import UserDetails from './UserDetails';
import Useroccupation from './Useroccupation';
import Marriage from './Marriage';
import Religion from './Religion';
import Admin from './Admin';
import Header from './Header';
import Home from './Home';

function App() {
  return (
    <>
        <Routes>
      <Route path='/userlogin' element={<UserReg/>}></Route>
      <Route path='/' element={<Userregister/>}></Route>
      <Route path='/Userdetail' element={<Userdetail/>}></Route>
      <Route path='/UserDetails' element={<UserDetails/>}></Route>
      <Route path='/Useroccupation' element={<Useroccupation/>}></Route>
      <Route path='/Marriage' element={<Marriage/>}></Route>
      <Route path='/Religion' element={<Religion/>}></Route>
      <Route path='/Admin' element={<Admin/>}></Route>
      <Route path='/Header' element={<Header/>}></Route>
      <Route path='/Home' element={<Home/>}></Route>
    </Routes>

    </>

  );
}

export default App;
