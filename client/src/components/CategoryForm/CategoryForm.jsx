import { useContext, useEffect, useState } from "react";
import { assets } from "../../assets/assests";
import { AppContext } from "../../context/AppContext";
import { addCategory } from "../../Service/CategoryService";
import toast from "react-hot-toast";

const CategoryForm = () => {
    const {setCategories, categories} = useContext(AppContext);
    const [loading, setloading] = useState(false);
    const [image, setImage] = useState(false);
    const [data, setData] = useState({
        name: "",
        description: "",
        bgColor: "#2c2c2c" 
    });

    useEffect(() => {
        console.log(data);
        
    }, [data]);

    const onChangeHandler = (e) => {
        const value = e.target.value;
        const name = e.target.name;
    setData((data) => ({ ...data, [name]: value }));
    }

    const onSubmitHandler = async(e) => {
            e.preventDefault();
            if (!image) {
                toast.error("Please select an image");
                return;
            }

            setloading(true);
            const formData = new FormData();
            formData.append("category", JSON.stringify({
                name: data.name,
                description: data.description,
                bgColor: data.bgColor,
            }));
            formData.append("file", image);

            try {
                const response = await addCategory(formData);
                console.log("addCategory response", response);
                if (response.status === 201) {
                    setCategories([...categories, response.data]);
                    toast.success("Category added successfully");
                    setData({
                        name: "",
                        description: "",
                        bgColor: "#2c2c2c",
                    });
                    setImage(null);
                }
            } catch (err) {
                console.error("addCategory error", err.response || err);
                const msg = err.response?.data?.message || err.message || "Error occurred while adding category";
                toast.error(msg);
            } finally {
                setloading(false);
            }
        }
    return (
        <div className="mx-2 mt-2">
            <div className="row">
                <div className="card col-md-12 form-container">
                    <div className="card-body">
                        <form onSubmit={onSubmitHandler}>
                            <div className="mb-3">
                                <label htmlFor="file" className="form-label">
                                    <img src={image ? URL.createObjectURL(image) : assets.upload} alt="" width={48} style={{ cursor: "pointer" }}/>
                                </label>
                                <input type="file" name="file" id="file" className='form-control' hidden onChange={(e) => setImage(e.target.files[0])}/>
                            </div>
                            <div className="mb-3">
                                <label htmlFor="name" className="form-label">Category Name</label>
                                <input type="text" name="name" id="name" className='form-control' placeholder='Enter category name' onChange={onChangeHandler} value={data.name}/>
                            </div>
                            <div className="mb-3">
                                <label htmlFor="description" className="form-label">Description</label>
                                <textarea name="description" id="description" className='form-control' placeholder='Write content here..' rows={4} onChange={onChangeHandler} value={data.description}></textarea>
                            </div>
                            <div className="mb-3">
                                <label htmlFor="bgColor" className="form-label">Background Color</label>
                                <input type="color" name="bgColor" id="bgColor" className='form-control form-control-color' onChange={onChangeHandler} value={data.bgColor} />
                            </div>
                            <button type="submit" disabled={loading} className="btn btn-warning">{loading ? "Loading..." : "Submit"}</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CategoryForm;