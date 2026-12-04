interface Product {
    id: number
    name: string
    price: number
    inStock: boolean
    discount?: number
}

const cart: Product[] = [
    {id: 1, name: "testing", price: 20000, inStock: true, discount: 2000},
    {id: 2, name: "testing2", price: 30000, inStock: true},
    {id: 3, name: "testing3", price: 40000, inStock: false, discount: 10000}
]

function calculateAvailableTotal(items: Product[]):number {
    let harga = 0;
    items.forEach((price) => {
        if(price.inStock === true) {
            harga+=price.price
            harga-=price.discount ?? 0  
        } 
    })

    console.log(harga)
    return harga;
}

calculateAvailableTotal(cart)