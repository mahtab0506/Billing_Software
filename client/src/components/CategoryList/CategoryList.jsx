import "./CategoryList.css";
import { useContext,useState } from "react";
import { AppContext } from "../../context/AppContext";
import { deleteCategory } from "../../Service/CategoryService";
import toast from "react-hot-toast";

const CategoryList = () => {
    const {categories, setCategories} = useContext(AppContext);
    const [searchTerm, setSearchTerm] = useState("");
    const filteredCategories = categories.filter(category => category.name.toLowerCase().includes(searchTerm.toLowerCase()));
    const deleteCategoryById = async(categoryId) => {
        try {
               const response = await deleteCategory(categoryId);
               if(response.status === 204){
                    const updatedCategories = categories.filter(category => category.categoryId !== categoryId);
                    setCategories(updatedCategories);
                    toast.success("Category deleted successfully");
               } else {
                    toast.error("Failed to delete category");
               }
        } catch (error) {
            console.error(error);
            toast.error("An error occurred while deleting the category");
        }
    }

    return (
        <div className="category-list-container" style={{height: '100vh', overflowY: 'auto', overflowX: 'hidden'}}>
            <div className="row pe-2">
                <div className="input-group mb-3">
                    <input type="text" name="keyword" id="keyword" className="form-control" placeholder="Search categories..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}/>
                    <button className="btn btn-outline-warning" type="button">Search</button>
                </div>
            </div>
            <div className="row g-3 pe-2">
                {filteredCategories.map((category, index) => (
                    <div key={index} className="col-12">
                        <div className="card p-3" style={{backgroundColor: category.bgColor}}>
                            <div className="d-flex align-items-center">
                                <div style={{marginRight: '15px'}}></div>
                                    <img src={category.imgUrl} alt={category.name} className="category-image me-3" />
                                <div className="flex-grow-1">
                                    <h5 className="mb-1 text-white">{category.name}</h5>
                                    <p className="mb-0 text-white">5 Items</p>
                                </div>
                                <div>
                                    <button className="btn btn-danger btn-sm"
                                    onClick={()=>deleteCategoryById(category.categoryId)}>
                                        <i className="bi bi-trash"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default CategoryList;