import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import AddPerson from './pages/AddPerson';
import AddCar from './pages/AddCar';
import DeleteCars from './pages/DeleteCars';

const App = () => {
    return (
        <Layout>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/add-person' element={<AddPerson />} />
                <Route path='/add-car/:id' element={<AddCar />} />
                <Route path='/delete-cars/:id' element={<DeleteCars />} />
            </Routes>
        </Layout>
    );
}

export default App;