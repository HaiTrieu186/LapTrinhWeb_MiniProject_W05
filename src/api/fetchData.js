export const fetchProducts= async (url="https://dummyjson.com/products")=>{
    try {
        const dataJSON= await fetch(url);
        const data= await dataJSON.json();
        //console.log(data.products);
        return data.products;

    } catch (error) {
        console.error('Error fetching products:', error);
        return [];
    }
}


export const getCategories= (list=[])=>{
    const listCategory=[]
    list.forEach(item =>{
        if (listCategory.indexOf(item.category)===-1)
            listCategory.push(item.category);
    })

    return listCategory;
}