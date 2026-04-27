import express from 'express';
import mongoose,{Schema} from 'mongoose';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());

await mongoose.connect('mongodb+srv://farhanullahjobs_db_user:090078601@cluster0.o68wfnj.mongodb.net/university?appName=Cluster0',{
  family: 4
});
const nameSchema = new mongoose.Schema({},{strict:false});
const Name = await mongoose.model('Name',nameSchema,'record');

app.get('/record',async (req,resp)=>{
  const all = await Name.find();
  resp.json(all);
});

app.post('/record',async (req,resp)=>{
  const newTeacher = new Name(req.body);
  const saved = await newTeacher.save();
  resp.json(saved);
});

app.put('/record/:id',async (req,resp)=>{
  const updated = await Name.findByIdAndUpdate(req.params.id, req.body,{new: true});
  resp.json(updated);
});


app.delete('/record/:id',async (req,resp)=>{
  await Name.findByIdAndDelete(req.params.id);
  resp.json({message: "Deleted"});
});


app.listen(2000);