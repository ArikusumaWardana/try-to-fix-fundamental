const tasks = [
    {
        id: 1,
        title: "Setup Next.js % Tailwind CSS",
        status: "Done",
        estimatedHours: 2,
    },
    {
        id: 2,
        title: "Integrasi Supabase Auth",
        status: "In Progress",
        estimatedHours: 4,
    },
    {
        id: 3,
        title: "Buat web worker parser",
        status: "Done",
        estimatedHours: 3,
    },
    {
        id: 4,
        title: "Slicing UI halaman Dashboard",
        status: "To Do",
        estimatedHours: 4,
    },
    {
        id: 5,
        title: "testing API Endpoint",
        status: "To Do",    
        estimatedHours: 2,
    }
];


let doneTask = tasks.filter((task) => task.status === "Done")
let taskTitle = tasks.map((task) => task.title)
let specificTask = tasks.find((task) => task.id === 3)
let inProgressTask = tasks.filter((task) => task.status === "To Do").map((task) => task.title)

console.log("Jawaban: ", doneTask)
console.log("Jawaban: ",taskTitle)
console.log("Jawaban: ", specificTask)
console.log("jawaban: ",inProgressTask)

