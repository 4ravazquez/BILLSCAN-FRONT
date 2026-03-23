const ProductNew: React.FC = () => {
  const handleSubmit = () => {};

  const handleChange = () => {};

  return (
    <>
      <a href="/products">&lt; Volver a Productos</a>
      <div>
        <form onSubmit={handleSubmit}>
          {/* Title */}
          <input
            type="text"
            name="title"
            onChange={handleChange}
            placeholder="Title"
          />

          {/* Image: Como subir? */}
          <div></div>

          {/* Description */}
          <h2>Description</h2>
          <textarea
            name="description"
            onChange={handleChange}
            placeholder="Description"
          />

          {/* Product Details */}
          <div>
            <h2>Product Details</h2>
            <h3>Barcode</h3>
            <p>
              <span className="material-symbols-outlined">barcode</span>
            </p>

            <h3>Price</h3>
            <input
              type="number"
              name="price"
              onChange={handleChange}
              placeholder="Price"
            />
          </div>

          <button type="submit">Save</button>
        </form>
      </div>
    </>
  );
};

export default ProductNew;
