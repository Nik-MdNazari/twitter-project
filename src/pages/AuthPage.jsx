import { Col, Row, Container, Image, Button, Modal, Form } from 'react-bootstrap';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function AuthPage() {
    const loginImage = '/src/assets/Twitter-BGK.png';
    const BASE_URL = 'https://c8fbccf1-7c4a-4a1b-92e7-2125d448cd01-00-2qevzkh9n21hc.sisko.replit.dev'

    const [modalShow, setModalShow] = useState(null);
    const handleShowSignUp = () => setModalShow("SignUp");
    const handleShowLogin = () => setModalShow("Login");
    const handleClose = () => setModalShow(null);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [authToken, setAuthToken] = useState(localStorage.getItem("authToken"));
    const navigate = useNavigate();

    // If there's a current user logged in, direct to their profile page
    useEffect(() => {
        const authToken = localStorage.getItem("authToken")
        if(authToken){
            navigate('/profile');
        }

    }, [authToken, navigate]);
    
    const handleSignUp = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(`${BASE_URL}/signup`, { username, password })
            console.log(res.data);
            handleClose();

        } catch(error) {
            console.error(error);
        }
    }

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(`${BASE_URL}/login`, { username, password });
            console.log(res);

            if(res.data && res.data.auth === true && res.data.token){
                localStorage.setItem("authToken", res.data.token);
                setAuthToken(res.data.token)
                console.log("Login was successful, token saved.")
            }

            handleClose();

        } catch (error) {
            console.error(error);
        }
    }

    return (
        <Row>
            <Col sm={6}>
                <Image src={loginImage} alt="Login Background Image" fluid/>
            </Col>

            <Col sm={6}>
                <i className='bi bi-twitter' style={{ fontSize: '54px', color: 'dodgerblue'}}> </i>
                <p className='mt-5' style={{ fontSize: '72px', fontWeight: 'bold' }}>Happening Now</p>
                <h2 className='my-5' style={{ fontSize: '38px', fontWeight: 'bold' }}>Join Twitter today.</h2>

                <Col sm={5} className='d-grid gap-2'>
                    <Button className='rounded-pill' variant='outline-dark' >
                        <i className='bi bi-google'></i> Sign Up with Google
                    </Button>

                    <Button className='rounded-pill' variant='outline-dark' >
                        <i className='bi bi-apple'></i> Sign Up with Apple
                    </Button>

                    <p style={{ textAlign: 'center' }}>or</p>

                    <Button className='rounded-pill'onClick={handleShowSignUp}>
                        Create Account
                    </Button>

                    <p style={{ fontSize: '14px' }}>
                        By signing up, you agree to the Terms of Service and Privacy Policy, including Cookie Use.
                    </p>

                    <p className='mt-5' style={{ fontWeight: 'bold' }}>
                        Already have an account?
                    </p>
                    
                    <Button 
                        className='rounded-pill' 
                        variant='outline-primary' 
                        onClick={handleShowLogin}
                    >
                        Sign in
                    </Button>

                </Col>


                {/* CREATE ACCOUNT MODAL */}
                <Modal 
                    show={modalShow !== null} 
                    onHide={handleClose} 
                    animation={false} 
                    centered
                >
                    <Modal.Body>
                        <h2 className='mb-4' style={{ fontWeight: 'bold' }}>
                            {modalShow == 'SignUp' ? "Create your account" : "Login to your account"}
                        </h2>

                        <Form 
                            className='d-grid gap-2 px-5' 
                            onSubmit={modalShow == 'SignUp' ? handleSignUp : handleLogin }
                        > 
                            <Form.Group className='mb-3' controlId='formBasicEmail'>
                                <Form.Control 
                                    type='email' 
                                    placeholder='Enter email' 
                                    value={username} 
                                    onChange={(e) => {setUsername(e.target.value)}}/>
                            </Form.Group>
                            
                            <Form.Group className='mb-3' controlId='formBasicPassword'>
                                <Form.Control type='password' placeholder='Enter password' value={password} onChange={(e) => {setPassword(e.target.value)}}/>
                            </Form.Group>

                            <p style={{ fontSize: '12px' }}>
                                By signing up, you agree to the Terms of Service and Privacy Policy, including Cookie Use. SigmaTweets may use your contact information, including your email address and phone number for purposes outlined in our Privacy Policy, like keeping your account seceure and personalising our services, including ads. Learn more. Others will be able to find you by email or phone number, when provided, unless you choose otherwise here.
                            </p>

                            <Button 
                                className='rounded-pill mb-3' 
                                type='submit'
                            >
                                {modalShow == 'SignUp' ? "Sign Up" : "Login"}
                            </Button>
                        </Form>
                    </Modal.Body>
                </Modal>

            </Col>            
        </Row>
    )
}