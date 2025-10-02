import Track from "./Track"

const Tracks = ({ songs }) => {

    return (
        <div>
            <h2 className="text-2xl font-bold mt-2">Recommended Tracks</h2>
            <div className="flex flex-col gap-5 mt-5">
                {
                    songs.map((song, index) => (
                        <Track key={index} song={song} />
                    ))
                }
            </div>
        </div>
    )
}

export default Tracks