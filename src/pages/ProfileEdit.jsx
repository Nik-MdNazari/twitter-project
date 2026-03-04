import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Container, Button, Form } from 'react-bootstrap';
import useLocalStorage from "use-local-storage";

export default function ProfileEdit() {

    const BASE_URL = 'https://c8fbccf1-7c4a-4a1b-92e7-2125d448cd01-00-2qevzkh9n21hc.sisko.replit.dev'
    const [authToken, setAuthToken] = useLocalStorage("authToken", );
    const [bio, setBio] = useState("");
    const [profilePicture, setProfilePicture] = useState();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const formData = new FormData()
            formData.append("bio", bio)
            formData.append("profilePicture", profilePicture)
            
            const res = await axios.put(`${BASE_URL}/profile/edit`, formData, 
                {
                    headers: {
                        Authorization: `Bearer: ${authToken}`,
                        "Content-Type": "multipart/form-data"
                    }
                }
            );
            console.log(res.data);   
            navigate('/profile')
            
        } catch (error) {
            console.error(error)
        }
    }

    return(
        <Container>
            <h2>Edit your profile details</h2>
            
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                    <Form.Control
                        type="text"
                        placeholder="Profile Bio"
                        value={bio}
                        onChange={(e) => {setBio(e.target.value)}}
                    />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Control
                        type="file"
                        onChange={(e) => {setProfilePicture(e.target.files[0])}}
                    />
                </Form.Group>
                
                <Button 
                    type="submit"
                    variant="primary"
                >
                    Save changes
                </Button>

            </Form>
        </Container>
    )
}