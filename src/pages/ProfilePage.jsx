import { useEffect, useState } from 'react';
import { Navbar, Container, Button, Row } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import ProfileSideBar from '../components/ProfileSidebar';
import ProfileMidBody from '../components/ProfileMidBody';

export default function ProfilePage() {

    const [authToken, setAuthToken] = useState(localStorage.getItem("authToken"))
    const navigate = useNavigate();

    // Check if there's a login session:
    //  1. immediately after mount
    //  2. whenever authToken changes
    useEffect(() => {
        if(!authToken){
            navigate('/');
        }
    }, [authToken, navigate])

    const handleLogout = () => {
        localStorage.removeItem("authToken");
        setAuthToken(null);
    }
    
    return (
        <Container>
            <Row>
                <ProfileSideBar handleLogout={handleLogout}/>
                <ProfileMidBody />
            </Row>
        </Container>
    )
}