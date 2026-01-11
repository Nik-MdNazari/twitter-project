import { useEffect, useState } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { Button, Col, Image, Row } from 'react-bootstrap';

export default function ProfilePostCard({ content, postId }) {
    const [likes, setLikes] = useState([]);

    // Decoding to get the userId
    const token = localStorage.getItem('authToken');
    const decode = jwtDecode(token);
    const userId = decode.id;

    const pic = "https://pbs.twimg.com/profile_images/1587405892437221376/h167Jlb2_400x400.jpg";
    const BASE_URL = 'https://a7384245-6fc9-41d6-be08-135a93d41375-00-37eirzyfgqryi.sisko.replit.dev'

    useEffect(() => {
        fetch(`${BASE_URL}/posts/${postId}`)
        .then((response) => response.json())
        .then((data) => setLikes(data.length))
        .catch((error) => console.error("Error:", error));
    }, [postId]); 

    // check if the CURRENT USER has LIKED the post
    const isLiked = likes.some((like) => like.user_id === userId); // returns 

    // runs the isLiked, which returns a BOOLEAN value
    // if the USER has LIKED(true), do removeFromLikes() and if the USER has NOT LIKED(false), do addToLikes()
    const handleLike = () => (isLiked? removeFromLikes() : addToLikes());

    // Sends a new POST request to backend, and updates the frontend
    const addToLikes = () => {
        // backend creates a LIKE object - this is the request body 
        axios.post(`${BASE_URL}/likes`, {
            user_id: userId,
            post_id: postId,
        })
        // Updating the frontend state - LIKES = [{}, {}, ...]
        .then((response) => {
            setLikes([...likes, {...response.data, likes_id: response.data.id}])
            // 1. spread the existing LIKES array
            // 2. inserts the new LIKE object from the response
        })
        .catch((error) => console.error("Error: ", error))

        console.log(`User ${userId} just liked post ${postId}`)
    }

    // Sends a new PUT request to backend, and UPDATE the frontend
    const removeFromLikes = () => {
        // Look up likes that belongs to the CURRENT USER that matches with one to be deleted
        const like = likes.find((like) => like.user_id === userId);

        // Sends a PUT request to update the like as inactive
        if(like){
            axios
            .put(`${BASE_URL}/likes/${userId}/${postId}`) // include userId and postId in the URL
            .then(() => {
                // update the frontend/state to reflect the removal of the like 
                setLikes(likes.filter((likeItem) => likeItem.user_id !== userId));
            })
            .catch((error) => console.error('Error: ', error))
        }
    }

    return(
        <Row
            className='p-3'
            style={{
                borderTop: '1-px solid #D3D3D3',
                borderBottom: '1px solid #D3D3D3'
            }}
        >
            <Col sm={1}>
                <Image src={pic} fluid roundedCircle />
            </Col>
            
            <Col>
                <strong>Haris</strong>
                <span> @haris.samingan Apr 16 </span>
                <p>{content}</p>
                <div className='d-flex justify-content-between'>
                    <Button variant='light'>
                        <i className='bi bi-chat'></i>
                    </Button>
                    <Button variant='light'>
                        <i className='bi bi-repeat'></i>
                    </Button>
                    <Button variant='light' onClick={handleLike}>
                        {isLiked ? (
                            <i className='bi bi-heart-fill text-danger'></i>
                        ) : (
                            <i className='bi bi-heart'></i>
                        ) }
                         { "" + likes.length}
                    </Button>
                    <Button variant='light'>
                        <i className='bi bi-graph-up'></i>
                    </Button>
                    <Button variant='light'>
                        <i className='bi bi-upload'></i>
                    </Button>
                </div>
            </Col>
        </Row>
    );
}