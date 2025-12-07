"use client"
import {useState} from "react";
import axios from 'axios';
function Product()
{
    const [productid,setproductid]=useState(0);
    const [productname,setproductname]=useState("");
    const [quantity,setquantity]=useState(0);
    const [price,setprice]=useState(0);
    const [description,setdescription]=useState("");
    const [file,setfile]=useState();
    const [preview,setpreview]=useState();
    const [imageavilable,setimageavailable]=useState(false);
    const formData=new FormData();

    function handleupload(e)
    {
        const file1=e.target.files[0];
        setfile(file1);
        const displayimage=URL.createObjectURL(file);
        setpreview(displayimage);
        setimageavailable(true);
    }
    async function handlesubmit(e)
    {
        e.preventDefault();
        // formData.append("productid", productid);
        // formData.append("productname", productname);
        // formData.append("quantity", quantity);
        // formData.append("price", price);
        // formData.append("description", description);
        if (file) formData.append("image", file);
        try{
            console.log(file)
            const res=await axios.post("http://localhost:3002/upload",{productid,productname,quantity,price,description,file})
            console.log(res);
        }
        catch(err)
        {
            console.log(err);
        }
    }

    return (
        <div className="w-full flex items-center justify-center font-mono">
            <div className="flex flex-col">
                <h1 className="mb-10 text-amber-600 text-2xl">Product Details</h1>
                <form onSubmit={handlesubmit} className="w-[80vw] flex flex-col border-2 rounded-xl p-3 [&>input]:border-2 [&>input]:rounded-xl [&>input]:mt-4 [&>input]:p-3">
                    <label>Product Id:</label>
                    <input type="number" value={productid} onChange={(e)=>setproductid(Number(e.target.value))}/>
                    <label>Product Name:</label>
                    <input type="text" value={productname} onChange={(e)=>setproductname(e.target.value)}/>
                    <label>Quantity</label>
                    <input type="number" value={quantity} onChange={(e)=>setquantity(Number(e.target.value))}/>
                    <label>Price</label>
                    <input type="text" value={price} onChange={(e)=>setprice(e.target.value)}/>
                    <label>Description:</label>
                    <textarea  className="text-xl border-2 mt-4 rounded-xl h-70 p-4" value={description} onChange={(e)=>setdescription(e.target.value)}></textarea>
                    <label>Upload Images</label>
                    <input type="file"  accept="image/*" multiple onChange={handleupload}/>
                    <div className="flex justify-end items-center">
                        <button type="submit" className="px-4 py-3 bg-amber-500 mt-5 rounded-xl font-bold hover:bg-amber-400 active:bg-amber-600">Submit</button>
                    </div>
                    
                    {imageavilable && <div>

                        <img src={preview} className="w-[40%] mt-10 rounded-xl h-[35vh]"/>

                    </div>}

                    

                </form>
                
            </div>
        </div>
    )
}

export default Product;