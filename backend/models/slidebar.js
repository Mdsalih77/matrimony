import mongoose from "mongoose";

const slidebarSchema = new mongoose.Schema(
    {
        image: {
            type: String,
            required: true,
            validate: {
                validator: function (v) {
                    return /\.(png)$/i.test(v);
                },
                message: props => `${props.value} is not a PNG image!`
            }
        },
        heading: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            required: true,
            trim: true
        },
        slidebarColor: {
            type: String,
            default: "#ffffff"
        },
        headingColor: {
            type: String,
            default: "#000000"
        },
        descriptionColor: {
            type: String,
            default: "#000000"
        },
        status: { type: String, enum: ["active", "inactive"], default: "inactive" }
    })


const Slidebar = mongoose.model("Slidebar", slidebarSchema, "slidebars");
export default Slidebar;
