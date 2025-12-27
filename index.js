const express = require("express")
const fs = require("fs")
const path = require("path")
const app = express()
const PORT = 3000
app.use(express.json())



const filePath = path.join(__dirname, "users.json")


const readUsers = () => {
    const data = fs.readFileSync(filePath, "utf-8")
    return JSON.parse(data)
}

const writeUsers = (users) => {
    fs.writeFileSync(filePath, JSON.stringify(users, null, 2))
}

/////////////////////////////////////////////first //////////////////////////////
app.post("/user", (req, res) => {
    const users = readUsers()
    const { name, email, age } = req.body

    const isExist = users.find(u => u.email === email)
    if (isExist) {
        return res.status(409).json({ message: "Email already exists" })
    }

// example-in-post-man
// const  users = {
//   "name": "Ahmed",
//   "email": "ahmed@gmail.com",
//   "age": 25
// }


    const newUser = {
        id: users.length ? users[users.length - 1].id + 1 : 1,
        name,
        email,
        age
    }

    users.push(newUser)
    writeUsers(users)

    res.status(201).json({ message: "User added", user: newUser })
})

//////////////////////////////////////first question /////////////////////////////////
app.patch("/user/:id", (req, res) => {
    const users = readUsers()
    const userId = Number(req.params.id)

    const user = users.find(u => u.id === userId)
    if (!user) {
        return res.status(404).json({ message: "User not found" })
    }

    const { name, email, age } = req.body

    if (name) user.name = name
    if (email) user.email = email
    if (age) user.age = age

    writeUsers(users)

    res.json({ message: "User updated", user })
})

//////////////////////////////////////secnd question /////////////////////////////////


app.delete("/user/:id", (req, res) => {
    const users = readUsers()
    const userId = Number(req.params.id)

    const userIndex = users.findIndex(u => u.id === userId)

    if (userIndex === -1) {
        return res.status(404).json({ message: "User not found" })
    }

    users.splice(userIndex, 1)

    fs.writeFileSync(
        "users.json",
        JSON.stringify(users, null, 2)
    )

    res.json({ message: "User deleted" })
})

//////////////////////////////////////third question /////////////////////////////////

app.get("/user/getByName", (req, res) => {
    const users = readUsers()
    const { name } = req.query

    const user = users.find(u => u.name === name)
    if (!user) {
        return res.status(404).json({ message: "User not found" })
    }

    res.json(user)
})

//////////////////////////////////////forth question /////////////////////////////////


app.get("/user", (req, res) => {
    const users = readUsers()
    res.json(users)
})

//////////////////////////////////////fifth question /////////////////////////////////

app.get("/user/filter", (req, res) => {
    const users = readUsers()
    const minAge = Number(req.query.minAge)

    const filteredUsers = users.filter(u => u.age >= minAge)
    res.json(filteredUsers)
})

//////////////////////////////////////sex question /////////////////////////////////

app.get("/user/:id", (req, res) => {
    const users = readUsers()
    const userId = Number(req.params.id)

    const user = users.find(u => u.id === userId)
    if (!user) {
        return res.status(404).json({ message: "User not found" })
    }

    res.json(user)
})

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})

//////////////////////////////////////seven question /////////////////////////////////
