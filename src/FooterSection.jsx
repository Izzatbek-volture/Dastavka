import React from 'react';

const articles = [
  {
    id: 1,
    img: '/img/article1.png',
    date: '05.03.2021',
    title: 'Режим использования масок и перчаток на территории магазинов',
    desc: 'Подробная информация о режимах использования масок и перчаток на территории магазинов "ЛЕНТА". Информация обновляется каждый будний день.',
    btn: 'Подробнее',
  },
  {
    id: 2,
    img: '/img/article2.png',
    date: '05.03.2021',
    title: 'Весеннее настроение для каждой',
    desc: '8 Марта – это не просто Международный женский день, это ещё день тюльпанов, приятных сюрпризов и праздничных тёплых пожеланий.',
    btn: 'Подробнее',
  },
  {
    id: 3,
    img: '/img/article3.png',
    date: '22.02.2020',
    title: 'ЗОЖ или ФАСТФУД. А вы на чьей стороне? Голосуем!',
    desc: 'Голосуйте за любимые категории, выбирайте категорию-победителя в мобильном приложении и получайте кешбэк 10% баллами в апреле!',
    btn: 'Подробнее',
  },
];

export default function FooterSection() {
  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="fw-bold" style={{fontSize: "2rem"}}>Статьи</h2>
        <a href="#" className="text-decoration-none text-secondary">Все статьи &gt;</a>
      </div>
      <div className="row row-cols-1 row-cols-md-3 g-4">
        {articles.map(article => (
          <div className="col" key={article.id}>
            <div className="card h-100 shadow-sm">
              <img src={article.img} className="card-img-top" alt={article.title} style={{height: "170px", objectFit: "cover"}} />
              <div className="card-body d-flex flex-column justify-content-between">
                <div>
                  <div className="text-muted mb-2" style={{fontSize: "0.95rem"}}>{article.date}</div>
                  <h5 className="card-title fw-bold" style={{fontSize: "1.1rem"}}>{article.title}</h5>
                  <p className="card-text" style={{fontSize: "1rem"}}>{article.desc}</p>
                </div>
                <button className="btn btn-success mt-2" style={{background: "#caffb9", color: "#222", border: "none"}}>
                  {article.btn}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}