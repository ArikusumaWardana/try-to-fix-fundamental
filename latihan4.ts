// Define Loading Interface
interface Loading {
    status: "loading"
}

// Define Success Interface
interface Success {
    status: "success"
    data: string[]
} 

// Define Errors Interface
interface Errors {
    status: "error"
    message: string
}

// Menggabungkan interface ke type dengan pemisah |
type ApiResponse = Loading | Success | Errors 

// Define function handleResponse, dengan parameter type diatas, dan output string
function handleResponse(response: ApiResponse):string {

    // Define variable pembantu
    let totalData = 0;
    let output = ""

    // cek jika status loading, maka output = memuat data
    if (response.status === "loading") {
        output = "Memuat data..."
    }
    // cek jika status success, hitung panjang array, lalu masukan ke output beserta pesannya
    else if (response.status === "success") {
        for (const s of response.data) {
            totalData+=1   
        }
        output = "Berhasil memuat " + totalData + " item"
    }
    // cek jika status error, munculkan output dengan ditambah response.message nya
    else if (response.status === "error") {
        output = "Gagal, Message: " + response.message
    }

    console.log(output)
    return output
}


handleResponse({status: "loading"})
handleResponse({status: "success", data: ['Item 1', 'Item 2', 'Item 3']})
handleResponse({status: "error", message: "Ini error le, adalah pokoknya"})
