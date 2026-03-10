import { useState, useEffect } from 'react';
import { Button, Col, Image, Nav, Row, Spinner } from 'react-bootstrap'
import { jwtDecode } from 'jwt-decode';
import ProfilePostCard from "./ProfilePostCard"
import { useDispatch, useSelector } from 'react-redux';
import { fetchPostsByUser } from '../features/posts/postsSlice';
//import axios from 'axios';
//import useLocalStorage from 'use-local-storage';
//import { useNavigate } from 'react-router-dom';

export default function ProfileMidBody() {
    const url = 'https://pbs.twimg.com/profile_banners/83072625/1602845571/1500x500'
    const pic = 'https://pbs.twimg.com/profile_images/1587405892437221376/h167Jlb2_400x400.jpg'
    const BASE_URL = "https://c8fbccf1-7c4a-4a1b-92e7-2125d448cd01-00-2qevzkh9n21hc.sisko.replit.dev"
    
    //const [posts, setPosts] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    const dispatch = useDispatch();
    const posts = useSelector(store => store.posts.posts);
    const loading = useSelector(store => store.posts.loading);

    /*
    const fetchPosts = (user_id) => {
    fetch(`${BASE_URL}/posts/user/${user_id}`)
        .then((res) => res.json())
        .then((data) => {
            setPosts(data);
            console.log("Fetched data:", data);
            
        })
        .catch((error) => console.error("Error: ", error))
    };
     */

    useEffect(() => {
        const token = localStorage.getItem("authToken")
        if( token ){
            const decodedToken = jwtDecode(token);
            const user_id = decodedToken.id;
            //fetchPosts(user_id)
            dispatch(fetchPostsByUser(user_id))
        } 

    }, [dispatch])

    return (
        
        <Col sm={6} className='bg-light' style={{ border: '1px solid lightgrey'}}>
            <div style={{ fontSize: '12px'}} className='my-2'>
                <input 
                    placeholder='Find tweets, profile, and # hashtags'
                    value={searchTerm} 
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className='w-50' 
                    variant=''></input>
                <Button 
                    style={{ fontSize:'12px', padding: '4px'}}
                    variant='primary'
                    className='mx-2'
                    >Search</Button>
            </div>
            
            <Image src={url} fluid/>
            
            <br/>

            <Image 
                src={pic}
                roundedCircle
                style={{
                    width: 150,
                    position: 'absolute',
                    top: '140px',
                    border: '4px solid #F8F9FA'
                }}
            />

            <Row className='justify-content-end'>
                <Col xs='auto'>
                    <Button className='rounded-pill mt-2' variant='outline-secondary'>
                        Edit Profile 
                    </Button>
                </Col>
            </Row>

            <p className='mt-5' style={{ margin: 0, fontWeight: 'bolder', fontSize: '24px'}}>Haris </p>

            <p style={{ marginBottom: '2px' }} muted>@haris.samingan</p>

            <p>I help people switch careers to be a software developer at <span style={{ color: 'dodgerblue'}}>sigmaschool.co</span></p>

            <p>Entrepreneur</p>

            <p>
                <strong>271</strong> Following <strong>610</strong> Followers 
            </p>

            <Nav variant='underline' defaultActiveKey='/home' justify>
                <Nav.Item>
                    <Nav.Link eventKey='/home'>Tweets</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link eventKey='link-1'>Replies</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link eventKey='link-1'>Highlights</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link eventKey='link-1'>Media</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link eventKey='link-1'>Likes</Nav.Link>
                </Nav.Item>
            </Nav>
            {loading && (
                <Spinner animation="border" className="ms-3 mt-3" variant='primary' />
            )}
            {posts.map((post) => (
                <ProfilePostCard key={post.id} content={post.content} post_id={post.id} />
            ))}
        </Col>
    )
}