import express from 'express'
import mongoose, { mongo } from 'mongoose'
import { config } from 'dotenv'

config({path:'.env'})
const app = express()

app.use(express.urlencoded({extended:true}))

mongoose.connect(process.env.MONGO_URI, {
    dbname: "NodeJs_Mastery_Course"
}).then(() => console.log("MongoDB connected")).catch((err) => console.log(err))

const taskSchema = new mongoose.Schema({
    task: { type: String, require: true },
    createdAt: { type: Date, default: Date.now }
})

const Task = mongoose.model("task", taskSchema)

app.get('/', (req, res) => {
    res.render('index.ejs', { message: null })
})

app.post('/submit', async (req, res) => {
    const {text} = req.body

    const db = await Task.create({task:text})
    
    if(!db)
        return res.render('index.ejs',{message:"Something Went Wrong..."})

    res.render('index.ejs', { message:"Task Added Successfully..." })
})

app.get('/task_list', async (req, res) => {

    const tasks = await Task.find()
    
   
    res.render('list.ejs',{tasks})
})

app.post('/delete/:id',async (req,res)=>{
    const id = req.params.id
    
    try {
        await Task.findByIdAndDelete(id)
        res.redirect('/task_list')
    } catch (error) {
        res.json({message:'Unable to delete the task..',success:true})
    }
})
const port = process.env.PORT

app.listen(port, () => console.log(`server is running on port ${port}`))