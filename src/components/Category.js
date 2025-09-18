function Category({name,stt})  {
    return (
        <option value={`${stt}`}>{name}</option>
    )
}

export default Category;