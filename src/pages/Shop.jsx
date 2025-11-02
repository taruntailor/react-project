import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { Shopcontext } from '../store/ShopContext'

export const Shop=()=> {
    const { products } = useContext(Shopcontext);
  return (
      <>
      <main class="main">
        <section class="breadcrumb">
          <ul class="breadcrumb__list flex container">
            <li>
               <Link to={"/"} className="nav__link active-link">Home</Link>

            </li>
            <li>
              <span class="breadcrumb__link"></span>
            </li>
            <li>
              <span class="breadcrumb__link">Shop</span>
            </li>
          </ul>
        </section>

        <section class="products container section--lg">
          <p class="total__products">
            We found <span>688</span> items for you!
          </p>
          <div class="products__container ">
      {/* <div className="tab__items"> */}
              <div className="tab__item active-tab" content id="featured">
                <div className="products__container grid">
                  {products.map((ele) => (
                    <div className="product__item">
                      <div className="product__banner">
                        <Link
                          to="/details"
                          state={ele.id}
                          className="product__images"
                        >
                          <img
                            src={ele.image}
                            alt=""
                            className="product__img default"
                            width={150}
                            height={150}
                          />
                          <img
                            src={ele.image}
                            alt=""
                            className="product__img hover"
                          />
                        </Link>
                        <div className="product__actions">
                          <a
                            href="#"
                            className="action__btn"
                            aria-label="Quick View"
                          >
                            <i className="fi fi-rs-eye"></i>
                          </a>
                          <a
                            href="#"
                            className="action__btn"
                            aria-label="Add to Wishlist"
                          >
                            <i className="fi fi-rs-heart"></i>
                          </a>
                          <a
                            href="#"
                            className="action__btn"
                            aria-label="Compare"
                          >
                            <i className="fi fi-rs-shuffle"></i>
                          </a>
                        </div>
                        <div className="product__badge light-pink">Hot</div>
                      </div>
                      <div className="product__content">
                        <span className="product__category">{ele.category}</span>
                        <Link to="/details" state={ele.id}>
                          <h3 className="product__title">{ele.title}</h3>
                        </Link>
                        <div className="product__rating">
                          {Array.from({
                            length: Math.round(ele.rating.rate),
                          }).map((ele) => (
                            <i className="fi fi-rs-star"></i>
                          ))}
                        </div>
                        <div className="product__price flex">
                          <span className="new__price">${ele.price}</span>
                          <span className="old__price">
                            ${Math.ceil(ele.price + (ele.price * 10) / 100)}
                          </span>
                        </div>
                        <a
                          href="#"
                          className="action__btn cart__btn"
                          aria-label="Add To Cart"
                        >
                          <i className="fi fi-rs-shopping-bag-add"></i>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          {/* </div> */}
          <ul class="pagination">
            <li>
              <a href="#" class="pagination__link active">
                01
              </a>
            </li>
            <li>
              <a href="#" class="pagination__link">
                02
              </a>
            </li>
            <li>
              <a href="#" class="pagination__link">
                03
              </a>
            </li>
            <li>
              <a href="#" class="pagination__link">
                ...
              </a>
            </li>
            <li>
              <a href="#" class="pagination__link">
                16
              </a>
            </li>
            <li>
              <a href="#" class="pagination__link icon">
                <i class="fi-rs-angle-double-small-right"></i>
              </a>
            </li>
          </ul>
        </section>

        <section class="newsletter section">
          <div class="newsletter__container container grid">
            <h3 class="newsletter__title flex">
              <img
                src="./assets/img/icon-email.svg"
                alt=""
                class="newsletter__icon"
              />
              Sign in to Newsletter
            </h3>
            <p class="newsletter__description">
              ...and receive $25 coupon for first shopping.
            </p>
            <form action="" class="newsletter__form">
              <input
                type="text"
                placeholder="Enter Your Email"
                class="newsletter__input"
              />
              <button type="submit" class="newsletter__btn">
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>
    </>
  )
}
