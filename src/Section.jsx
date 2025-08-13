import React from 'react';

const products = [
  {
    id: 1,
    img: '/img/product1.png',
    title: 'Г/Д Блинчики с мясом вес. Россия',
    price: '44,50 ₽',
    oldPrice: '50,50 ₽',
    discount: '-50%',
    rating: 4,
    btnColor: 'success',
  },
  {
    id: 2,
    img: '/img/product2.png',
    title: 'Молоко ПРОСТОКВАШИНО паст...',
    price: '44,50 ₽',
    oldPrice: '50,50 ₽',
    discount: '-50%',
    rating: 5,
    btnColor: 'success',
  },
  {
    id: 3,
    img: '/img/product3.png',
    title: 'Колбаса сырокопченая МЯСНАЯ...',
    price: '44,50 ₽',
    oldPrice: '50,50 ₽',
    discount: '-50%',
    rating: 3,
    btnColor: 'danger',
  },
  {
    id: 4,
    img: '/img/product4.png',
    title: 'Сосиски вареные МЯСНАЯ ИСТОРИЯ...',
    price: '44,50 ₽',
    oldPrice: '50,50 ₽',
    discount: '-50%',
    rating: 4,
    btnColor: 'success',
  },
];

const newProducts = [
  {
    id: 5,
    img: '/img/product5.png',
    title: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    price: '599,99 ₽',
    rating: 4,
    btnColor: 'success',
  },
  {
    id: 6,
    img: '/img/product3.png',
    title: 'Колбаса сырокопченая МЯСНАЯ...',
    price: '44,50 ₽',
    rating: 3,
    btnColor: 'danger',
  },
  {
    id: 7,
    img: '/img/product4.png',
    title: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    price: '159,99 ₽',
    rating: 4,
    btnColor: 'success',
  },
  {
    id: 8,
    img: '/img/product2.png',
    title: 'Молоко ПРОСТОКВАШИНО паст...',
    price: '49,39 ₽',
    rating: 5,
    btnColor: 'success',
  },
];

const boughtProducts = [
  {
    id: 9,
    img: '/img/product6.png',
    title: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    price: '77,99 ₽',
    rating: 4,
    btnColor: 'success',
  },
  {
    id: 10,
    img: '/img/product4.png',
    title: 'Колбаса сырокопченая МЯСНАЯ...',
    price: '159,99 ₽',
    rating: 3,
    btnColor: 'success',
  },
  {
    id: 11,
    img: '/img/product5.png',
    title: 'Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»',
    price: '599,99 ₽',
    rating: 4,
    btnColor: 'success',
  },
  {
    id: 12,
    img: '/img/product2.png',
    title: 'Молоко ПРОСТОКВАШИНО паст...',
    price: '49,39 ₽',
    rating: 5,
    btnColor: 'success',
  },
];

function ProductCard({ product }) {
  return (
    <div className="col mb-4">
      <div className="card h-100">
        <div className="position-absolute top-0 start-0 badge bg-danger" style={{fontSize: '0.8rem', left: '8px', top: '8px'}}>
          {product.discount}
        </div>
        <img src={product.img} className="card-img-top" alt={product.title} style={{height: '120px', objectFit: 'contain'}} />
        <div className="card-body p-2">
          <div className="d-flex justify-content-between align-items-center mb-1">
            <span className="fw-bold">{product.price}</span>
            {product.oldPrice && <span className="text-muted" style={{fontSize: '0.9rem'}}>{product.oldPrice}</span>}
          </div>
          <div style={{fontSize: '0.95rem'}}>{product.title}</div>
          <div className="mt-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <span key={i} style={{color: i < product.rating ? '#ff9800' : '#ccc'}}>★</span>
            ))}
          </div>
          <button className={`btn btn-${product.btnColor} w-100`} style={{fontSize: '0.95rem'}}>
            В корзину
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Section() {
  return (
    <div className="container py-3">
      
      <div className="mb-4 pb-2 border-bottom">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="fw-bold m-0">Акции</h3>
          <a href="#" className="text-decoration-none text-secondary">Все акции &gt;</a>
        </div>
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-4 g-3">
          {products.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      </div>
      
      <div className="mb-4 pb-2 border-bottom">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="fw-bold m-0">Новинки</h3>
          <a href="#" className="text-decoration-none text-secondary">Все новинки &gt;</a>
        </div>
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-4 g-3">
          {newProducts.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      </div>
  
      <div>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="fw-bold m-0">Покупали раньше</h3>
          <a href="#" className="text-decoration-none text-secondary">Все покупки &gt;</a>
        </div>
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-4 g-3">
          {boughtProducts.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      </div>
    </div>
  );
}