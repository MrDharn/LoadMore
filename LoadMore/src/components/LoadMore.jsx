import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import '../css/LoadMore.css'

const LoadMore = () => {
  const [loading, setLoading] = useState(false);
  const [errMsg, setErrorMsg] = useState(null);
  const [products, setProducts] = useState([]);
  const [count, setCount] = useState(0);
  const [disable, setDisable] = useState(false);

  const URL = "https://dummyjson.com/products";

  async function fetchProducts(url) {
    try {
      setLoading(true);
      const response = await fetch(
        `${url}?limit=20&skip=${count === 0 ? 0 : count * 20}`
      );
      const data = await response.json();
      if (data && data.products) {
        setProducts((prevProducts) => [...prevProducts, ...data.products]);

        setLoading(false);
      }
    } catch (e) {
      setLoading(false);
      setErrorMsg(e.message);
    }
  }

  useEffect(() => {
    fetchProducts(URL);
  }, [count]);

  useEffect(() => {
    if (products && products.length === 100) setDisable(true);
  }, [products]);

  console.log(products);

  if (loading) {
    return <div>Loading !!! please Wait. </div>;
  }

  if (errMsg !== null) {
    return <div>Products could not be fetched !!!</div>;
  }

  const handleLoadMore = () => {
    setCount(count + 1);
  };
  console.log(count);

  return (
    <div className="container">
      {products && products.length > 0 ? (
        products.map((product, index) => {
          return (
            <div className="item-container" key={index}>
              <img src={product.thumbnail} alt={product.title} />
              <p>{product.title}</p>
              <h3>$ {product.price}</h3>
            </div>
          );
        })
      ) : (
        <div>Loading Failed </div>
      )}
      <div className="btn">
        <button onClick={handleLoadMore} disabled={disable}>
          Load More
        </button>
      </div>
      {disable ? <h5>You have reached the maximum of 100</h5> : null}
    </div>
  );
};

export default LoadMore;
