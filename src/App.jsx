import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AuthPage from './pages/AuthPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import ProfileEdit from './pages/ProfileEdit.jsx';
import { Provider } from 'react-redux'
import store from './store'

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path='/profile' element={<ProfilePage />} />
          <Route path='/login' element={<AuthPage />} />
          <Route path='*' element={<AuthPage />}/>
          <Route path='/profile/edit' element={< ProfileEdit/>}/>
        </Routes>
      </BrowserRouter>
    </Provider>
  )
}