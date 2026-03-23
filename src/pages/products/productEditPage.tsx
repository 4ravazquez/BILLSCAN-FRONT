const ProductEdit: React.FC = () => {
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
            value={product.title}
            onChange={handleChange}
            placeholder="Title"
          />

          {/* Image: Como subir? */}
          <div></div>

          {/* Description */}
          <h2>Description</h2>
          <textarea
            name="description"
            value={product.description}
            onChange={handleChange}
            placeholder="Description"
          />

          {/* Product Details */}
          <div>
            <h2>Product Details</h2>
            <h3>Barcode</h3>
            <p>
              <span className="material-symbols-outlined">barcode</span>
              {product.barcode}
            </p>

            <h3>Price</h3>
            <input
              type="number"
              name="price"
              value={product.price}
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

export default ProductEdit;

<Container>
  {/* Back link */}
  <Row>
    <Col>
      <Link to="/products">Volver a Productos</Link>
    </Col>
  </Row>

  {/* Title + Actions */}
  <Row>
    <Col>
      <h1>{product.name}</h1>
      <div>{/*Botones*/}</div>
    </Col>
  </Row>

  {/* Img + Product Details */}
  <Row>
    <Col>
      <div>
        <img src={product.image} alt={product.name} />
      </div>
    </Col>
    <Col>
      <div>
        <h2>Product Details</h2>

        <div className="detail-item">
          <span className="label">Barcode</span>
          <span className="value">
            <span className="material-symbols-outlined">barcode</span>
            {product.barcode}
          </span>
        </div>

        <div className="detail-item">
          <span className="label">Price</span>
          <span className="value">{product.price} €</span>
        </div>
      </div>
    </Col>
  </Row>

  {/* Description */}
  <Row>
    <Col>
      <div>
        <h2>Description</h2>
        <p>{product.description}</p>
      </div>
    </Col>
  </Row>
</Container>;
