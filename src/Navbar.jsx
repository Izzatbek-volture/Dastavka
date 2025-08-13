import React from 'react';

export default function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-white border-bottom py-2" style={{borderColor: "#ff69b4"}}>
        <div className="container-fluid">
          <a className="navbar-brand d-flex align-items-center" href="#">
            <img src="./img/logo.png" alt="" width="32" height="32" className="me-2" />
            <span className="fw-bold">СЕВЕРЯНОЧКА</span>
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar" aria-controls="mainNavbar" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="mainNavbar">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <button className="btn btn-success d-flex align-items-center me-3">
                  <span className="me-2">&#9776;</span>
                  Каталог
                </button>
              </li>
              <li className="nav-item">
                <form className="d-flex" role="search">
                  <input className="form-control me-2" type="search" placeholder="Найти товар" aria-label="Search" />
                  <button className="btn btn-outline-secondary" type="submit">
                    <span role="img" aria-label="search">🔍</span>
                  </button>
                </form>
              </li>
            </ul>
            <div className="d-flex align-items-center gap-3">
              <div className="text-center">
                <span role="img" aria-label="favorite">🤍</span>
                <div className="small">Избранное</div>
              </div>
              <div className="text-center">
                <span role="img" aria-label="orders">📦</span>
                <div className="small">Заказы</div>
              </div>
              <div className="text-center">
                <span role="img" aria-label="cart">🛒</span>
                <div className="small">Корзина</div>
              </div>
              <div className="d-flex align-items-center border rounded px-2 py-1 bg-light">
                <img src="./img/nav-img4.png" alt="" width="32" height="32" className="rounded-circle me-2" />
                <span className="me-1">Алексей</span>
                <span>&#9660;</span>
              </div>
            </div>
          </div>
        </div>
      </nav>
      <div className="banner d-flex align-items-center justify-content-center" style={{backgroundImage: "url('./img/bg-img.png')"}}>
        <img className="banner__img me-4" src="./img/img.png" alt="" />
        <h1 className="banner__title m-0">
          Доставка бесплатно от 1000 ₽
        </h1>
      </div>
    </>
  );
}