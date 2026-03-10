import { Button, Col, Row, Image } from 'react-bootstrap'
import { useEffect, useState } from 'react'
import { jwtDecode } from 'jwt-decode'
import axios from 'axios'

export default function ProfilePostCard({ content, post_id }) {
    const pic = "https://pbs.twimg.com/profile_images/1587405892437221376/h167Jlb2_400x400.jpg"
    const BASE_URL = "https://c8fbccf1-7c4a-4a1b-92e7-2125d448cd01-00-2qevzkh9n21hc.sisko.replit.dev"

    const [likes, setLikes] = useState(0);
    const [liked, setLiked] = useState(false);
    const authToken = localStorage.getItem("authToken")

    useEffect(() => {
    fetch(`${BASE_URL}/likes/post/${post_id}`)
        .then((res) => res.json())
        .then((data) => {
            setLikes(data.length);
            // Maintaining the "liked" state on mount:
            /*
                PROBLEM: Everytime page refreshes, liked = "false", UI will revert to default
                SOLUTION: On every refresh, we check if the current user has already liked the post
                EXPLANATION: "data" would have the current user's id
                STEPS: 
                    1. Get the user ID by decoding the authToken
                    2. Check if like object (data) returned, contains the current user ID
                    3. If it has, store it in liked as - true
            */
            const currentUserId = jwtDecode(authToken)?.id;
            const alreadyLiked = data.some((like) => like.user_id === currentUserId) // returns TRUE if the condition checks out
            setLiked(alreadyLiked) 
        })
        .catch((error) => console.error("Error: ", error));
    }, [post_id, authToken]);

    const handleLike = async () => {
        const prevLikes = likes;
        setLikes(prev => prev + 1)
        setLiked(true)

        try {
            const res = await fetch(`${BASE_URL}/likes`, { 
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${authToken}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({post_id})
            })

            if (!res.ok){
                throw new Error("Failed to like post.")
            }

        } catch (error) {
            // If request fails.. revert to local state back 
            setLikes(prevLikes)
            setLiked(false)
            console.error(error.message)
        }
    }

    const handleUnlike = async () => {

        const prevLikes = likes
        // Decrease like count by 1 and sets liked to false
        setLikes(prev => prev - 1)
        setLiked(false)

        try {
            // Sends a DELETE request to likes/:post_id
            // Include the JWT Token from localStorage in the Authorization header 
            const res = await fetch(`${BASE_URL}/likes/${post_id}`, {
                method: 'DELETE',
                headers: {
                    "Authorization": `Bearer ${authToken}`,
                    "Content-Type": "application/json",
                }
            })

            if(!res.ok) {
                throw new Error("Failed to unlike post.");
            }

        } catch (error) {
            // If request fails.. revert to local state back 
            setLikes(prevLikes)
            setLiked(true)
            console.error(error.message)
        }
    }

    return (
        <Row
            className='p-3'
            style={{
                borderTop: '1px solid #D3D3D3',
                borderBottom: '1px solid #D3D3D3'
            }}
        >
            <Col sm={1}>
                <Image src={pic} fluid roundedCircle/>
            </Col>

            <Col>
                <strong>Haris </strong>
                <span>@haris.samingan ⋅ Apr 16</span>
                <p>{content}</p>
                <div className='d-flex justify-content-between'>
                    <Button variant='light'>
                        <i className='bi bi-chat'></i>
                    </Button>
                    <Button variant='light'>
                        <i className='bi bi-repeat'></i>
                    </Button>
                    <Button variant='light' onClick={liked === false ? handleLike : handleUnlike}>
                        <i className={liked === false ? 'bi bi-heart' : 'bi bi-heart-fill text-danger' }> <span className='text-dark'>{likes}</span></i>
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
    )
}