    import React, { useState } from "react";

    const Carting = () => {
    const [product, setProduct] = useState({ name: "", qty: "", price: "" }); // ✅ fixed
    const [cart, setCart] = useState([]);
    const [editIndex, setEditIndex] = useState(null);

    let handleProduct = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    let handleDelete = (index) => {
        setCart(cart.filter((_, i) => i !== index));
    };

    let handleEdit = (index) => {
        setProduct(cart[index]);
        setEditIndex(index);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editIndex !== null) {
        setCart(cart.map((crt, i) => (i === editIndex ? product : crt))); // ✅ fixed
        setEditIndex(null); // ✅ fixed
        } else {
        setCart((prevCart) => [...prevCart, product]);
        }
        setProduct({ name: "", qty: "", price: "" }); // ✅ fixed
    };

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">

        {/* Form Card */}
        <div className="bg-white w-full max-w-lg rounded-xl shadow-md p-6 mb-8">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">
            {editIndex !== null ? "✏️ Edit Product" : "🛒 Add to Cart"}
            </h1>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
                type="text"
                name="name"
                value={product.name}
                onChange={handleProduct}
                placeholder="Enter the name of the product."
                className="border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
                type="number"
                name="qty"
                value={product.qty}
                onChange={handleProduct}
                placeholder="Enter the quantity."
                className="border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
                type="number"
                name="price"
                value={product.price}
                onChange={handleProduct}
                placeholder="Enter the cost of the product."
                className="border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <div className="flex gap-3">
                <button
                type="submit"
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition duration-200"
                >
                {editIndex !== null ? "Update Now" : "Submit"}
                </button>

                {editIndex !== null && (
                <button
                    type="button"
                    onClick={() => {
                    setEditIndex(null);
                    setProduct({ name: "", qty: "", price: "" });
                    }}
                    className="w-full bg-gray-400 hover:bg-gray-500 text-white font-semibold py-2 rounded-lg transition duration-200"
                >
                    Cancel
                </button>
                )}
            </div>
            </form>
        </div>

        {/* Cart Items */}
        <div className="w-full max-w-lg flex flex-col gap-4">
            {cart.map((item, index) => (
            <div
                key={index}
                className="bg-white rounded-xl shadow-md p-5 border-l-4 border-blue-400"
            >
                <h3 className="text-lg font-bold text-gray-800 mb-1">🏷️ {item.name}</h3>
                <h4 className="text-gray-600 text-sm">Quantity: {item.qty}</h4>
                <h4 className="text-gray-600 text-sm">Price: ${item.price}</h4>
                <h4 className="text-blue-600 font-semibold mt-1">
                Total: ${item.qty * item.price}
                </h4>

                <div className="flex gap-3 mt-4">
                <button
                    onClick={() => handleEdit(index)}  // ✅ fixed
                    className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-1 rounded-lg text-sm font-medium transition duration-200"
                >
                    ✏️ Edit
                </button>
                <button
                    onClick={() => handleDelete(index)}  // ✅ fixed
                    className="bg-red-400 hover:bg-red-500 text-white px-4 py-1 rounded-lg text-sm font-medium transition duration-200"
                >
                    🗑️ Delete
                </button>
                </div>
            </div>
            ))}
        </div>

        </div>
    );
    };

    export default Carting;