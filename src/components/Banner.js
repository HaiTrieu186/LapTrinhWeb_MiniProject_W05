

function Banner({title, ActionCall}){
    return (
    <div className="p-5 text-center bg-primary">
        <h1 className="m-5 text-white">{title}</h1>
        <button className="btn btn-danger m-2 p-3">{ActionCall}</button>
    </div>
    )
}

export default Banner;