// Define Interface
interface Product {
    id: number
    name: string
    price: number
    inStock: boolean
    discount?: number
}

// Define cart dengan menerapkan tipe array dari product
const cart: Product[] = [
    {id: 1, name: "testing", price: 20000, inStock: true, discount: 2000},
    {id: 2, name: "testing2", price: 30000, inStock: true},
    {id: 3, name: "testing3", price: 40000, inStock: false, discount: 10000}
]

// membuat fungsi dengan mengambil parameter array dari interface Product dengan keluaran harus berupa angka
function calculateAvailableTotal(items: Product[]):number {
    // Define variable harga untuk menampung price nantinya
    let harga = 0;
    // melakukan perulangan dari cart
    items.forEach((price) => {
        // Mengecek kondisi apakah di cart itu inStock nya true atau tidak, jika true, maka lanjut ke penghitungan price
        if(price.inStock === true) {
            // menambahkan harga dengan price di cart
            harga+=price.price

            // mengurangi harga dengan discount di cart, tapi jika tidak ada discount, maka harga akan dikurangi 0
            harga-=price.discount ?? 0  
        } 
    })

    // cetak harga ke console
    console.log(harga)
    return harga;
}

// memanggil fungsi calculate dengan parameter array cart yang sudah di define
calculateAvailableTotal(cart)