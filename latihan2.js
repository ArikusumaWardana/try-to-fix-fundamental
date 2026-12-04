async function getUsers() {

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("Gagal ambil data, status: " + response.status) 
        }

        const data = await response.json()
        
        const formattedUsers = data.map((user) => ({
            name: user.name,
            username: user.username,
            email: user.email,
            company: user.company.name
        }))

        console.log(formattedUsers)
            
    } catch (error) {
        console.error("Terjadi kesalahan: ", error.message)
    }

}


getUsers()