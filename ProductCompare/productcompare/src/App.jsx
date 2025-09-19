import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=12")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      });
  }, []);

  const toggleCompare = (product) => {
    setSelected((sel) =>
      sel.find((p) => p.id === product.id)
        ? sel.filter((p) => p.id !== product.id)
        : sel.length < 3
        ? [...sel, product]
        : sel
    );
  };

  return (
    <div className="container">
      <h1>Product Compare</h1>
      {loading ? (
        <div style={{ margin: 48, color: "#b1b1b2" }}>Loading products...</div>
      ) : (
        <div className="products">
          {products.map((product) => (
            <div className="card" key={product.id}>
              <img src={product.thumbnail} alt={product.title} />
              <h3>{product.title}</h3>
              <div>Brand: {product.brand}</div>
              <div>Category: {product.category}</div>
              <div>Rating: {product.rating}</div>
              <div>Price: ₹{product.price}</div>
              <button
                className={
                  selected.find((p) => p.id === product.id) ? "selected" : ""
                }
                onClick={() => toggleCompare(product)}
                disabled={
                  !selected.find((p) => p.id === product.id) &&
                  selected.length === 3
                }
              >
                {selected.find((p) => p.id === product.id)
                  ? "Remove"
                  : "Add to Compare"}
              </button>
            </div>
          ))}
        </div>
      )}

      {selected.length > 0 && (
        <div className="compare-table">
          <h2>Comparison</h2>
          <table>
            <thead>
              <tr>
                <th>Feature</th>
                {selected.map((p) => (
                  <th key={p.id}>{p.title}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Price</td>
                {selected.map((p) => (
                  <td key={p.id}>₹{p.price}</td>
                ))}
              </tr>
              <tr>
                <td>Brand</td>
                {selected.map((p) => (
                  <td key={p.id}>{p.brand}</td>
                ))}
              </tr>
              <tr>
                <td>Category</td>
                {selected.map((p) => (
                  <td key={p.id}>{p.category}</td>
                ))}
              </tr>
              <tr>
                <td>Rating</td>
                {selected.map((p) => (
                  <td key={p.id}>{p.rating}</td>
                ))}
              </tr>
              <tr>
                <td>Description</td>
                {selected.map((p) => (
                  <td key={p.id} style={{ fontSize: 13 }}>
                    {p.description}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;
