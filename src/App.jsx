import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from './components/Header/Header.jsx';
import Home from './components/Home/Home.jsx';
import Navbar from './components/Navbar/Navbar.jsx';
import Rating from './components/Rating/Rating.jsx';
import Shop from './components/Shop/Shop.jsx';


function AppContent({students}) {
    const location = useLocation();

    return (
        <>
            <Header/>
            <Navbar/>

            <Routes>
                <Route path="/" element={<Home students={students}/>} />
                <Route path="/rating" element={<Rating students={students}/>}/>
                <Route path="/shop" element={<Shop/>}/>

                
            </Routes>
        </>
    );
}

function App() {
    
    const [students, setStudents] = useState([]);

    useEffect(() => {
        fetch('https://eauraserver-production.up.railway.app/api/students')
            .then(response => response.json())
            .then((data) => {
                setStudents(data)
            })
            .catch((error) => {
                console.error('Error fetching students:', error);
            });

            
    }, []);

  return (
    <BrowserRouter>
    <Routes>
    <Route path="*" element={<AppContent students={students}/>} />
    </Routes>
    </BrowserRouter>
  )
}

export default App
