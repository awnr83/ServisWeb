export const getProduts = async () => {
    try {
        const response= await fetch('https://fakestoreapi.com/products');
        if(response.status==200){
            const data= await response.json();

            return data
        }else
            return []
        
    } catch (error) {
        console.log(error)
        return []
    }
}
