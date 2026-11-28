import mongoose from "mongoose";

const callLogSchema = new mongoose.Schema(
  {
patientName:{
  type:String,
  trim:true,
},
phone:{
  type:String,
  trim:true,
},
status:{
  type:String,
  enum:["In Progress","Completed","Missed","Failed"],
  default:"In Progress"
},
duration:{
  type:Number,
  default:0
},
transcript:{
  type:String,
  default:""
},
startedAt: {
  type: Date,
},
endedAt: {
  type: Date,
},
  },
  {
    timestamps: true,
  }
);

const CallLog=mongoose.model(
  "CallLog",
  callLogSchema
);

export default CallLog;