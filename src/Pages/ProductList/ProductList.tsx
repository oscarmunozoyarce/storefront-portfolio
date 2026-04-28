import "./ProductList.css";

import axios from "axios";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

import { type Product } from "../../types/Product";
import { categoryTitles, formatCategory } from "../../config/Categories";

import ProductCard2 from "../../components/ProductCard2/ProductCard2";
import { FaAngleLeft, FaAngleRight, FaSort } from "react-icons/fa6";

type ProductsResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};

export default function ProductList() {
  const { category } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const titleRef = useRef<HTMLDivElement | null>(null);

  const [items, setItems] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);

  const LIMIT = 20;
  const MAX_VISIBLE = 5;

  const cat = category ?? "all";
  const pageTitle = categoryTitles[cat] ?? formatCategory(cat);

  const page = Number(searchParams.get("page")) || 1;

  const setPage = (newPage: number) => {
    setSearchParams({ page: String(newPage) });
  };

  useEffect(() => {
    if (titleRef.current) {
      titleRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [page, cat]);

  useEffect(() => {
    if (!cat) return;

    const skip = (page - 1) * LIMIT;

    const url = category
      ? `https://dummyjson.com/products/category/${category}?limit=${LIMIT}&skip=${skip}`
      : `https://dummyjson.com/products?limit=${LIMIT}&skip=${skip}`;

    axios
      .get<ProductsResponse>(url)
      .then((response) => {
        setItems(response.data.products);
        setTotal(response.data.total);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [cat, page]);

  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in-up");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.1 },
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [items]);

  const totalPages = Math.ceil(total / LIMIT);

  const getVisiblePages = () => {
    if (totalPages <= MAX_VISIBLE) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    let start = Math.max(1, page - Math.floor(MAX_VISIBLE / 2));
    let end = start + MAX_VISIBLE - 1;

    if (end > totalPages) {
      end = totalPages;
      start = end - MAX_VISIBLE + 1;
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  };

  const visiblePages = getVisiblePages();

  return (
    <div className="list-container">
      <div className="filter-container">hello this is a filter container</div>

      <div className="content-container">
        <div className="products-header" ref={titleRef}>
          <div className="list-category-wrapper">
            {category && category !== "all-products" && (
              <>
                <Link to="/products" className="list-category-home">
                  All Products
                </Link>

                <FaAngleRight className="list-category-icon" />
              </>
            )}

            <div className="list-category-name">
              {category && category !== "all-products"
                ? category
                    .replace(/-/g, " ")
                    .replace(/\b\w/g, (char) => char.toUpperCase())
                : "All Products"}
            </div>
          </div>

          <div className="list-buttons-wrapper">
            <div className="list-title">{pageTitle}</div>

            <div className="list-sort">
              <FaSort />
              <label>Sort by: Default</label>
            </div>
          </div>
        </div>

        <div className="product-grid">
          {items.map((product) => (
            <Link
              key={product.id}
              to={`/products/${product.id}?page=${page}`}
              className="fade-in-up product-link"
            >
              <ProductCard2 product={product} />
            </Link>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="pagination">
            {page !== 1 && (
              <button
                onClick={() => setPage(page - 1)}
                className="page-moving-button"
              >
                <FaAngleLeft />
              </button>
            )}

            {visiblePages[0] > 1 && (
              <>
                <button className="inactive-page" onClick={() => setPage(1)}>
                  1
                </button>

                {visiblePages[0] > 2 && <span className="ellipsis">...</span>}
              </>
            )}

            {visiblePages.map((p) => (
              <button
                key={p}
                className={page === p ? "active-page" : "inactive-page"}
                onClick={() => setPage(p)}
              >
                {p}
              </button>
            ))}

            {visiblePages[visiblePages.length - 1] < totalPages && (
              <>
                {visiblePages[visiblePages.length - 1] < totalPages - 1 && (
                  <span className="ellipsis">...</span>
                )}

                <button
                  className="inactive-page"
                  onClick={() => setPage(totalPages)}
                >
                  {totalPages}
                </button>
              </>
            )}

            {page !== totalPages && (
              <button
                onClick={() => setPage(page + 1)}
                className="page-moving-button"
              >
                <FaAngleRight />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
