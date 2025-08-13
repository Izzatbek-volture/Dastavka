import React from 'react';

export default function Mainn() {
  return (
    <div className="container py-4" style={{background: "#fefbee"}}>
      
      <h2 className="fw-bold mb-4" style={{fontSize: "2.2rem"}}>Специальные предложения</h2>
      <div className="row g-4 mb-5">
        <div className="col-md-6">
          <div className="d-flex align-items-center rounded shadow-sm p-4" style={{background: "linear-gradient(90deg, #ffd6c2 60%, #fff 100%)"}}>
            <div>
              <h5 className="fw-bold mb-2">Оформите карту «Северяночка»</h5>
              <div className="mb-2" style={{fontSize: "1rem"}}>
                И получайте бонусы при покупке<br />в магазинах и на сайте
              </div>
            </div>
            <img src="./img/main.png" alt="" style={{width: "160px", marginLeft: "auto"}} />
          </div>
        </div>
        <div className="col-md-6">
          <div className="d-flex align-items-center rounded shadow-sm p-4" style={{background: "#eaffea", position: "relative"}}>
            <div>
              <h5 className="fw-bold mb-2">Покупайте акционные товары</h5>
              <div className="mb-2" style={{fontSize: "1rem"}}>
                И получайте вдвое больше бонусов
              </div>
            </div>
            <img src="./img/main2.png" alt="" style={{width: "140px", marginLeft: "auto"}} />
           
            <div style={{position: "absolute", top: 10, right: 30, color: "#ff4d00", fontWeight: "bold", fontSize: "1.5rem"}}>+</div>
            <div style={{position: "absolute", bottom: 10, left: 30, color: "#ff4d00", fontWeight: "bold", fontSize: "1.5rem"}}>+</div>
          </div>
        </div>
      </div>
      
      <h2 className="fw-bold mb-4" style={{fontSize: "2.2rem"}}>Наши магазины</h2>
      <div className="mb-3 d-flex flex-wrap gap-2">
        <button className="btn btn-success">п.Щельяюр</button>
        <button className="btn btn-light">д.Вертеп</button>
        <button className="btn btn-light">с.Краснобор</button>
        <button className="btn btn-light">д.Диюр</button>
      </div>
      <div className="rounded overflow-hidden" style={{background: "#fff"}}>
        <img src="./img/main-bg.png" alt="" className="img-fluid w-100" style={{minHeight: "300px", objectFit: "cover"}} />
      </div>
    </div>
  );
}