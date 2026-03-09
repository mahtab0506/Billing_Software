const ItemForm = () => {
    return (
        <div className="item-form-container" style={{height: '100vh',overflowY: 'auto', overflowX: 'hidden'}}>
            <div className="mx-2 mt-2">
            <div className="row">
                <div className="card col-md-8 form-container">
                    <div className="card-body">
                        <form>
                            <div className="mb-3">
                                <label htmlFor="image" className="form-label">
                                    <img src="https://placehold.co/48x48" alt="" width={48}/>
                                </label>
                                <input type="file" name="image" id="image" className='form-control' hidden />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="itemName" className="form-label">Item Name</label>
                                <input type="text" name="itemName" id="itemName" className='form-control' placeholder='Enter item name' />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="category" className="form-label">Category</label>
                                <select name="category" id="category" className="form-control">
                                    <option value="">--Select Category--</option>
                                    <option value="Category 1">Category 1</option>
                                    <option value="Category 2">Category 2</option>
                                </select>
                            </div>
                            <div className="mb-3">
                                <label htmlFor="price" className="form-label">Price</label>
                                <input type="number" name="price" id="price" className='form-control' placeholder='&#8377;200.00' />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="description" className="form-label">Description</label>
                                <textarea name="description" id="description" className='form-control' placeholder='Write content here..' rows={4}></textarea>
                            </div>
                            <button type="save" className="btn btn-warning">Save</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
    )
}

export default ItemForm;