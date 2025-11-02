import React from 'react';
import { Link } from 'react-router-dom';

export const Header=()=>{
  return (
    <div>
      <header className="header">
        {/* <div className="header__top">
          <div className="header__container container">
            <div className="header__contact">
              <span>(+01) - 2345 - 6789</span>
              <span>Our location</span>
            </div>
            <p className="header__alert-news">
              Super Values Deals - Save more coupons
            </p>
            <a href="login-register.html" className="header__top-action">
              Log In / Sign Up
            </a>
          </div>
        </div> */}

        <nav className="nav container">
          <Link to={"/"} className="nav__logo">
            <img className="nav__logo-img" src="src/assets/img/logo.svg" alt="website logo" />
          </Link>

          <div className="nav__menu" id="nav-menu">
            <div className="nav__menu-top">
              <Link to={"/"} className="nav__menu-logo">
                <img src="./assets/img/logo.svg" alt="" />
              </Link>
              <div className="nav__close" id="nav-close">
                <i className="fi fi-rs-cross-small"></i>
              </div>
            </div>

            <ul className="nav__list">
              <li className="nav__item">
                <Link to={"/"} className="nav__link active-link">Home</Link>
              </li>
              <li className="nav__item">
                <Link to={"/shop"} className="nav__link">Shop</Link>
              </li>
              <li className="nav__item">
                <Link to={"/Account"} className="nav__link">My Account</Link>
              </li>
              <li className="nav__item">
                <Link to={"compare"} className="nav__link">Compare</Link>
              </li>
              <li className="nav__item">
                <Link to={"/login"} className="nav__link">Login</Link>
              </li>
            </ul>

            <div className="header__search">
              <input
                type="text"
                placeholder="Search For Items..."
                className="form__input"
              />
              <button className="search__btn">
                <img src="src/assets/img/search.png" alt="search icon" />
              </button>
            </div>
          </div>

          <div className="header__user-actions">
            <Link to={"/wishlist"} className="header__action-btn" title="Wishlist">
              <img src="src/assets/img/icon-heart.svg" alt="" />
              <span className="count">3</span>
            </Link>
            <Link to={"/cart"} className="header__action-btn" title="Cart">
              <img src="src/assets/img/icon-cart.svg" alt="" />
              <span className="count">3</span>
            </Link>
            <div className="header__action-btn nav__toggle" id="nav-toggle">
              <img src="./assets/img/menu-burger.svg" alt="" />
            </div>
          </div>
        </nav>
      </header>
    </div>
  );
}
