import mongoose from "mongoose";
const executionLogSchema=new mongoose.Schema({
  timestamp:{type:Date,default:Date.now},
  type:{type:String,required:true},
  toolName:{type:String,default:""},
  message:{type:String,required:true,maxlength:1000},
  details:{type:String,default:"",maxlength:4000},
},{_id:false})
const browserActivitySchema=new mongoose.Schema({
   timestamp:{type:Date,default:Date.now},
   action:{type:String,required:true},
   url:{type:String,default:""},
},{_id:false});
const fileRefSchema = new mongoose.Schema(
  {
    fileId:{type:mongoose.Schema.Types.ObjectId,ref:"FileRecord",required:true},
    name:{type:String,required:true},
    format:{type:String,required:true},
    size:{type:Number,default:0},
  },
  { _id: false },
);

const taskSchema=new mongoose.Schema({
userId:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true,index:true},
botId:{type:mongoose.Schema.Types.ObjectId,ref:"Bot",default:null},
title:{type:String,required:true,maxlength:8000},
description:{type:String,required:true,maxlength:8000},
status:{type:String,default:"pending"},
executionLogs:{type:[executionLogSchema],default:[]},
browserActivity:{type:[browserActivitySchema],default:[]},
finalResult:{type:String,default:[]},
generatedFiles:{type:[fileRefSchema],default:[]},
error:{type:String,default:""},
startedAt:{type:Data,default:null},
completedAt:{type:Data,default:null},
durationMs:{type:Number,default:0}


},{timestamps:true})
taskSchema.index({userId:1,createdAt:-1});
taskSchema.index({userId:1,status:1,createdAt:-1});
taskSchema.index({userId:1,updatedAt:-1}); 
taskSchema.index({userId:1,botId:1});
export const Task=mongoose.model('Task',taskSchema)