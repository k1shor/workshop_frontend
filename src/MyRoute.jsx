import React from 'react'
import { BrowserRouter, HashRouter, Route, Routes } from 'react-router-dom'
import Homepage from './pages/Homepage'
import Aboutpage from './pages/About'
import Layout from './components/layout/Layout'
import NotFound from './pages/NotFound'

const MyRoute = () => {
    return (
        <HashRouter>
            <Routes>

                <Route element={<Layout />}>

                    <Route index element={<Homepage />} />
                    {/* <Route path='/' element ={<Homepage />}/> */}
                    <Route path='/about' element={<Aboutpage />} />

                    <Route path='*' element = {<NotFound/>} />
                
                </Route>
            </Routes>
        </HashRouter>
    )
}

export default MyRoute