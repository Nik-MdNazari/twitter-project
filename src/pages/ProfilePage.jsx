import { Container, Row } from 'react-bootstrap'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import useLocalStorage from 'use-local-storage'
import ProfileSideBar from '../components/ProfileSidebar';
import ProfileMidBody from '../components/ProfileMidBody';


export default function ProfilePage(){

    const [authToken, setAuthToken] = useLocalStorage('authToken', '');
    const navigate = useNavigate();

    // Check for authToken ...
    //   - immediately upon component mount
    //   - whenever authToken changes 
    useEffect(()=>{
        if(!authToken){
            navigate('/login')
        }
    }, [authToken, navigate])


    // Clear authToken from local storage
    const handleLogout = () => {
        setAuthToken('')
    }

    return(
        <>
            <Container>
                <Row>
                    <ProfileSideBar handleLogout={handleLogout}/>
                    <ProfileMidBody />
                </Row>
            </Container>
        </>       
    )
}