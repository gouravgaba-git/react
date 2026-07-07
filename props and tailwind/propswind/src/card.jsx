function Card( {username,sentence}){
    return <>
        <div className="bg-amber-700 flex flex-wrap rounded-lg p-4 m-4 border-2 border-black">
            <h1>{username}</h1>
            <h2> {sentence}</h2>
        </div>
    </>
}
export default Card;