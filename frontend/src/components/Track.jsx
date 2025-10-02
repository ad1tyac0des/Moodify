import { useRef } from "react"

const Track = ({ song }) => {
    const audioRef = useRef(null);
    const playPauseHandler = () => {
        audioRef.current.play()
    }

    return (
        <div className="flex justify-between items-center bg-blue-50/80 hover:bg-blue-100/70 transition-colors duration-200 p-4 rounded cursor-pointer">
            <div>
                <h5 className="text-xl">{song.title ? song.title : "Song Name"}</h5>
                <p className="text-sm text-blue-700">{song.artist ? song.artist : "Artist Name"}</p>
            </div>

            <audio ref={audioRef} className="hidden" src={song?.audio}></audio>

            <div>
                <img onClick={playPauseHandler} className="select-none" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAXCAYAAADgKtSgAAACmUlEQVR4AWyTi1kjMQyER9vIQSehE6gkH5VwVwnpJOlE989onSwPY8vzkORdZ9n0fdRBOOLIP4SoDnESzGZ9a16qHiPxiH8XojokNcFsVprX4EfchdlKVQ/rjn7TbB70NF8Hlpo/Mnahk7hrCpG3HekxDkpqh6f5SppmZmPOSfAUJOTajMrJe5r2xEX9kFRpG6H8QCsH3eU6SXrVtxEnGogDKpjA3aEA9jYYPDmRk5cR16H0yYl/pLpKOotidjm7iJO/rgynRwHNhNKcaFoOs4BPal1Y71K/SOIt+hpdKBjiAK2BMbCOqraukRUwZI4rEsvmjeAD3tE/WGc4E0RcM5maNxlc2uA0EcPJXsC4ThxuWq2/Ur1pxlzVYOL6CclkpoqCre6EHI6B5oswg7JNYQrUN1VxVXoh76RSrqq6yWPSUAe4LT0iZlNB2sxclRVaRWefghvqS3Vdmh+bhWtvygSzxg+qx7DCKdmiglLjnYUXOaHPXNwr9r9KM/sx7mGrO/wJ4lHzZc+Xoyv9TlQU9kUimiSRMJOvhSz0rxNT6FOiNZ64pU/IB/Yb/fwFQac1mpqEsJ5KrmWAs5zgXUkKIhS0znifgAvCMxXegY+JBmkeiUym0QZD9ERhDm8EL51ofRWQ+cxT8aUUKV66j7qjHZBc1fpy53kbDKpvFNyk8j8N33bTVIzC4mfkNKchZC5slwcYrYs7JyhjpYRQLjflaTVXUBJvYV0zIgSC8MbtIGQ/eU6yu0T2QweyZiYFOLtjw2Ya+X3M5gi5y34tduVRiCZlIsi+4Mhd7PKA2GRbitWslYO3saL5Ddbpu2Apq/gxkkdgjs1rG7QPMdhXkxvIqVsAAUxMr+z3gLEa+JXvehthHu/QdJdbpf8AAAD//0snaewAAAAGSURBVAMAHhveOVZpZ8oAAAAASUVORK5CYII=" alt="btn" />
            </div>
        </div>
    )
}

export default Track


// PAUSE BUTTON IMAGE   
// data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAXCAYAAADgKtSgAAAClElEQVR4AWyTi3kUMQyEx9sISSWETqASoJJAJVwq4ahE/DPSPnKgz3qNxrLs29s0srQS2a6YpBpYkcHtFFLQNgE7tHV6NC+VsdgqSihWAVLBmIKyJsEprHc8I+ZsjwOY3sz9OFMb1d5ICIcreWGvnN4NqC2T5QQTrEJ2TxgCPpySNylSWqsmap9kjEtbw6WVJiXRpGNdhMMoBcCTdUicAGPMSpjl0iYjXNFJo0eUFPPUF61QyTMGHhw7y9Wa2M5t+1lMZ+IdLLdxdekV7Bf6G+ilCIZ24mCimAG8hzhO4s0XFkDlrY5RP5jT0mdpPUP5rlof8aaByfKMuaHkJhPxAlglg3xObnT5tUFT1Yukm8+VdKfy1LAQOG3vuA/oLDOs3APHmzcx1UwPOh13zMgMJZc4SJZiGPt/dFoyeZlPfRBcbyYA7UVcHfWdHRtrkMjAqYYBmZwr0N4NyZ30/jWMc8u76OCz10zhZUkTyduZXEj/G01aO8lJH6Mwl1rwLrWSGI0zolCFFNiGZ629Je2aBHiuHVpAxHZEs+po6CZkgy8+RSOPLR9+qDQrhWlD2EkKMYqkEMOB5eaTpIoJtzGyLLL8G8t3LfFZ6ol5OIeK6o+tyHQRY8ezODn6ugnfeHLpFf+VfT8ls+Rv24e9VukbPee/kBqpIuzx5I670PaSL33R0hv4J8g3V9C7c/wb6o/m7i+DOKvY4MCeyVfSZWT0iHkChv0B7IYKUciSpzcuS9lctPfPm7to3X/Hmi5NOnddJ3ysnaxins627tNU3rDRKVey1RRsoYFqXj/JGCZbE9qR8ub58WCDpGh0bxJgb1SgJYz+K5Rqit5WkLZ9K/Esw1ZSu8tbOJ1LqfvQhqWIq9bpWNJfAAAA///Vb9J8AAAABklEQVQDABPQ2jVUI0+ZAAAAAElFTkSuQmCC