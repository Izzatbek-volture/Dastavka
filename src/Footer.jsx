import React from 'react';

export default function Footer() {
  return (
    <footer
      className="py-3"
      style={{
        background: "#fefbee url('/img/bg-img.png') repeat",
        fontSize: "1rem",
        borderTop: "1px solid #f3e9c8"
      }}
    >
      <div className="container-fluid">
        <div className="row gy-3 align-items-center">
          <div className="col-12 col-md-auto d-flex flex-column flex-md-row align-items-center gap-3 justify-content-center justify-content-md-start">
            <img src="/img/footer-logo.png" alt="logo" style={{width: 60, height: 60}} />
            <div className="d-flex align-items-center gap-2 mt-2 mt-md-0">
              <a href="#"><img src="/img/instagram.png" alt="instagram" style={{width: 22}} /></a>
              <a href="#"><img src="/img/vkontakte.png" alt="vk" style={{width: 22}} /></a>
              <a href="#"><img src="/img/facebook.png" alt="facebook" style={{width: 22}} /></a>
              <a href="#"><img src="/img/ok.png" alt="ok" style={{width: 22}} /></a>
            </div>
            <span className="d-flex align-items-center ms-md-3 mt-2 mt-md-0" style={{fontWeight: 500}}>
              <img src="/img/phone.png" alt="phone" style={{width: 18, marginRight: 6}} />
              8 800 777 33 33
            </span>
          </div>
          <div className="col-12 col-md d-flex flex-wrap justify-content-center justify-content-md-start gap-2 mt-2">
            <a href="#" className="text-secondary text-decoration-none">О компании</a>
            <a href="#" className="text-secondary text-decoration-none">Контакты</a>
            <a href="#" className="text-secondary text-decoration-none">Статьи</a>
            <a href="#" className="text-secondary text-decoration-none">Вакансии</a>
            <a href="#" className="text-secondary text-decoration-none w-100 w-md-auto">Политика обработки персональных данных</a>
          </div>
          <div className="col-12 d-flex justify-content-center justify-content-md-end align-items-center mt-2">
            <span style={{fontSize: "0.95rem"}}>
              Дизайн <img src="/img/logo-za.png" alt="zasovskiy" style={{height: 16, verticalAlign: "middle", marginLeft: 4}} />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}