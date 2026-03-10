import { useDispatch, useSelector } from "react-redux"
import { searchUser, fetchUser } from "../features/users/usersSlice"
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchBar(){

    const [search, setSearch] = useState('')
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const results = useSelector(user => user.users.result);
    const loading = useSelector(user => user.users.loading)
    const error = useSelector(user => user.users.error)
    
    const handleSearch = () => {
        dispatch(searchUser(search))
    }   

    const handleViewProfile = (user_id) => {
        dispatch(fetchUser(user_id))
        navigate(`/ProfileView/${user_id}`)
    }

    return(
        <>
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}/>
            <button onClick={handleSearch}>Search</button>
            <ul>
                {results.map((result) => (
                    <li key={result.id} onClick={()=>{handleViewProfile(result.id)}}>
                        {result.username || result.content}
                    </li>
                ))}
            </ul>

            {loading && (
                <Spinner animation="border" className="ms-3 mt-3" variant='primary' />
            )}
            {error && (
                <div className="" variant='danger'>{error}</div>
            )}

        </>
    )
}