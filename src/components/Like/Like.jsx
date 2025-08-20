import React, { useState } from 'react';
import "./like.css"
import likeImg from "../../assets/like.png"
import deslikeImg from "../../assets/deslike.webp"

function Like() {
    const [like, setLike] = useState(false);
    const [numerosLikes, setNumerosLikes] = useState(50)

    const darLike = () => {
        if(like) {
            setNumerosLikes(numerosLikes - 1)
            setLike(false)
        } else {
            setNumerosLikes(numerosLikes + 1)
            setLike(true)
        }
    };

    return (
        <>
            <button className='like-bnt' onClick={darLike}>
                <img  className="like-img" src={like ? likeImg : deslikeImg} alt="" />
                <p>{numerosLikes}</p>
            </button>
        </>
    )
}

export default Like;