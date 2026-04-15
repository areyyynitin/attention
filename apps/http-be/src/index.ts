import { prisma } from '@repo/db/prisma';
import express from 'express'

const app = express()
app.use(express.json())

app.post('/signp' ,async (req,res) => {
    const {email , name} = req.body;

    if(!email || !name) {
        return res.status(400).json({error:'Email and name are required'})
    }

    try {
        await prisma.user.create({
            data:{
                email:email,
                name:name
            }
        })
        return res.status(201).json({message:'User created successfully'})
    } catch (error) {
        console.error('Error creating user:', error);
        return res.status(500).json({error:'Internalll server error'})
    }
})

app.listen(3000)