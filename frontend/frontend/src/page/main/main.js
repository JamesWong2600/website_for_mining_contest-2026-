import React from 'react';
import './main.css';
import { useNavigate } from 'react-router-dom';
import icon1 from '../../assets/icon/icon1.png';
import icon2 from '../../assets/icon/icon2.png';
import icon3 from '../../assets/icon/icon3.png';



function Main() {
  const navigate = useNavigate();
  const switchPage = (page) => {
    navigate(`/${page}`);
  };
  return (
	<div>
	<div className="navbar">
        <div className="navbar-left">
          <span className="nav-item" onClick={() => switchPage('Announcement')}>Announcement</span>
          <span className="nav-item" onClick={() => switchPage('Event')}>Event</span>
          <span className="nav-item" onClick={() => switchPage('Team')}>Team</span>
        </div>
      </div>
      <div className="page">
    <h1>麥塊挖礦大賽公益組織</h1>  
     <div className="card-parent">
      <div className="card">
        <h2>非盈利組織</h2>
        <img className="card-image" src={icon1} alt="yes"/>
        <p>我們致力於提供公平的競賽環境，拒絕接受任何贊助，所有比賽資金由主辦方提供，希望大家能玩得開心，這是我們的初衷。</p>
      </div>
      <div className="card">
        <h2>强大硬體設備</h2>
        <img className="card-image" src={icon2} alt="yes"/>
        <p>我們的主硬體資源還是用上了3台9950x主機，并且每臺配置128GB + 1隻Pcle 5.0的SSD，並且我們使用了2.5Gbps網絡。</p>
      </div>
     <div className="card">
        <h2>合作邀請</h2>
        <img className="card-image" src={icon3} alt="yes"/>
        <p>我們每次比賽都會盡可能尋找麥塊實況主作爲合作夥伴，共同推動這一公益賽事的發展。</p>
      </div>
    </div> 
    </div>
	</div>
  );
}

export default Main;