


import { Response, Request } from "express";
import { PrismaClient } from "../../generated/prisma";


const prisma = new PrismaClient();
export const registerUser = async (req:Request, res: Response) =>{
    const {name, email, role} = req.body;

    try{
        const user = await prisma.user.create({
            data: {name,email, role},
        });
        res.status(201).json(user);

    }catch(error : any){
        res.status(400).json({error: error.message});
    }
};

export const getUsers = async(req: Request, res: Response) =>{
    try{
        const users = await prisma.user.findMany();
        res.status(200).json(users);
    }catch(error: any){
        res.status(500).json({error: "server error!"});
    }

}