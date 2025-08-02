import { NextFunction, Request,Response } from "express";


export const isAdmin  = (req: Request, res: Response, next: NextFunction) =>{
    const role = req.headers['x-role'];

    if(role == 'admin'){
        next();
    }else{
        res.status(403).json({error: 'admin access only'});
    }

}