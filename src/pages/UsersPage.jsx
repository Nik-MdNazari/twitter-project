import { useState, useEffect } from "react";
import axios from "axios";
import { Container, Button, Row, Col } from 'react-bootstrap'
import useLocalStorage from "use-local-storage";


export default function UsersPage() {

    const BASE_URL = 'https://c8fbccf1-7c4a-4a1b-92e7-2125d448cd01-00-2qevzkh9n21hc.sisko.replit.dev'
    const [users, setUsers] = useState([])
    const [authToken, setAuthToken] = useLocalStorage("authToken", )

    const fetchUsers = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.get(`${BASE_URL}/users`, 
                {
                    headers: {
                        Authorization: `Bearer: ${authToken}`
                    }
                })

            setUsers(res.data);

        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() =>  {
        fetchUsers();

    }, [authToken, ]) 


    return(
        <Container>
            <h2>Users List</h2>
            {users.forEach(element => {
                users
            });}
        </Container>
    )
}