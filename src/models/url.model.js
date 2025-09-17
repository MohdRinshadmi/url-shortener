import mongoose from "mongoose";

const urlSchema = new mongoose.Schema({
    urlId: {
        type: String,
        required: true,
        unique: true
    },
    originalurl : {
        type: String,
        required: true
    },
    shorturl: {
        type: String,
        required: true,
        unique: true
    },
    clicks: { // Track number of clicks
        type: Number,
        default: 0
    },
}, 
{ timestamps: true }
);

const Url = mongoose.model("Url", urlSchema);

export default Url; 
