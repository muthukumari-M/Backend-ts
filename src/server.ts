import mongoose from 'mongoose';
import dotenv from 'dotenv';
import app from './app';


dotenv.config();

mongoose.connect(process.env.MONGO_URL as string).then(() =>
{
    console.log("DB Connected Sucessfully");
}).catch((err)=>{
   console.log("DB Error",err)
})

const PORT=process.env.PORT || 5000

app.listen(5000, () =>
{
   console.log(`app is running on part ${PORT}`)
})