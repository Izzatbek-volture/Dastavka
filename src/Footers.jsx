import React from 'react'

function Footers  ()  {
  return (
    <div>
      <div className="dvd d-sm-none d-flex justify-content-center align-items-center ms-3 pasition-fixed bottom-0">
          <div className="text-center me-3">
            <i class="fa-regular fa-heart"><img src="./img/nav-img.png" alt="" /></i>
            <div className="small">Избранное</div>
          </div>
          <div className="text-center me-3">
            <i class="fa-brands fa-shopify"><img src="./img/nav-img2.png" alt="" /></i>
            <div className="small">Заказы</div>
          </div>
          <div className="text-center me-3">
            <i class="fa-regular fa-cart-shopping"><img src="./img/nav-img3.png" alt="" /></i>
            <div className="small">Корзина</div>
          </div>


          <div className="d-flex align-items-center">
           
            <img
              src="./img/nav-img4.png"
              alt="user"
              className="rounded-circle me-2"
            />
            
            <span>Алексей</span>
          </div>
        </div>
    </div>
  )
}

export default Footers