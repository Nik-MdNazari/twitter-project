//import { axios } from 'axios'
import { useState } from 'react'
import { Button, Form, Modal } from 'react-bootstrap'
//import { jwtDecode } from 'jwt-decode';
import { useDispatch } from 'react-redux';
import { savePost } from '../features/posts/postsSlice';

export default function NewPostModal( { show, handleClose }){
    const BASE_URL = "https://c8fbccf1-7c4a-4a1b-92e7-2125d448cd01-00-2qevzkh9n21hc.sisko.replit.dev"
    
    const dispatch = useDispatch();
    const [postContent, setPostContent] = useState("");
    //const [postTitle, setPostTitle] = useState("");
    

    /* 
    const handleSave = () => {
        // Get stored jwt token 
        const token = localStorage.getItem("authToken")
        console.log("Token being fetched from local storage", token);
        // Decode token to fetch user.id
        const decoded = jwtDecode(token);
        const user_id = decoded.id
        
        const data = {
            title: postTitle,
            content: postContent,
            user_id: user_id,
        }

        axios.post(`${BASE_URL}/posts`, data)
        .then((res) => {
            console.log("Success: ", res.data)
            handleClose();
        })
        .catch((error) => {
            console.error("Error", error.message)
        })
    }
    */

    const handleSave = (postContent) => {
        dispatch(savePost(postContent));
        handleClose();
        setPostContent("");
    }

    return(
        <>
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton></Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group controlId='postTitle'>
                            <Form.Control
                                placeholder = 'Place a title'
                                as="textarea"
                                rows={1}
                                onChange={(e) => setPostTitle(e.target.value)}
                                className='mb-3'
                            />
                        </Form.Group>
                        <Form.Group controlId="postContent">    
                            <Form.Control
                                placeholder = 'What is happening ?!'
                                as="textarea"
                                rows={3}
                                onChange={(e) => setPostContent(e.target.value)}
                            />
                        </Form.Group>
                        
                        <Modal.Footer>
                            <Button 
                                variant='primary'
                                className='rounded-pill'
                                onClick={handleSave}
                            >Tweet
                            </Button>
                        </Modal.Footer>
                    </Form>
                </Modal.Body>
            </Modal>
        </>
    )
}