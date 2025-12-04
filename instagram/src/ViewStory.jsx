import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'

function ViewStory() {
    const { id, tot } = useParams();
    const [story, setStory] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetch(`https://instagram-backend-iuaz.onrender.com/stories/${id}`)
            .then((data) => data.json())
            .then((data) => setStory(data))
            .catch((err) => console.log(err));
    }, [id]);

    if (id > tot || id <= 0) {
        navigate('/');
    }

    return (
        <div>
            {story ? (
                <div className="story-container">
                    
                    {/* 🔵 Blurred Background */}
                    <img 
                        src={story.image} 
                        className="story-blur-bg" 
                        alt="" 
                    />

                    {/* 🔵 Main Content */}
                    <div className="story-content">

                        <Link to={`/story/${Number(id) - 1}/${tot}`}>
                            <i className="bi bi-arrow-left-circle story-arrow"></i>
                        </Link>

                        <img className="story-main-img" src={story.image} alt="" />

                        <Link to={`/story/${Number(id) + 1}/${tot}`}>
                            <i className="bi bi-arrow-right-circle story-arrow"></i>
                        </Link>

                    </div>

                </div>
            ) : (
                <p>loading...</p>
            )}
        </div>
    );
}

export default ViewStory;
