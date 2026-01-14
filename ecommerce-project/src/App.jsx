import { Routes, Route} from 'react-router';
import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css'
import { HomePage } from './Pages/HomePage'
import { CheckoutPage } from './Pages/checkout/CheckoutPage';
import { OrderPage } from './Pages/OrderPage';
import { TrackingPage } from './Pages/TrackingPage';
import { NotFoundPage } from './Pages/NotFoundPage';

function App() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    axios.get('/api/cart-items?expand=product')
        .then((response) => {
            setCart(response.data);
        });
  }, []);

  return (
    <Routes>
      <Route path="/" element={<HomePage cart = {cart} />}></Route>
      <Route path="checkout" element={<CheckoutPage cart = {cart}/>}/>
      <Route path="orders" element={<OrderPage />}/>
      <Route path="tracking" element={<TrackingPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
