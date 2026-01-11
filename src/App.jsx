import 'bootstrap/dist/css/bootstrap.min.css'
import { BrowserRouter, Routes, Route  } from 'react-router-dom';
import AuthPage from './pages/AuthPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import { Provider } from 'react-redux'
import store from './store'

export default function App(){
  return(
    <Provider store = {store}>
      <BrowserRouter>
        <Routes>
          <Route path='/login' element={<AuthPage/>}/>
          <Route path='/profile' element={<ProfilePage/>}/>
          <Route path='/*' element={<AuthPage/>} />
        </Routes>
      </BrowserRouter>
    </Provider> 
  )
}