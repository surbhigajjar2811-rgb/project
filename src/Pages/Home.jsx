import React from 'react'

const Home = () => {
  return (
    <div id="carouselExample" className="carousel slide">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src="https://tse3.mm.bing.net/th/id/OIP.eh5RRJ5l1pqHQDN1ubb1VAHaEx?pid=Api&P=0&h=180" className=" d-block w-800 " alt="..." height={600} width={1800} />
    </div>
    <div className="carousel-item">
      <img src="https://tse2.mm.bing.net/th/id/OIP.zNVoNugGJ3qAixNjxDp6KwHaEK?pid=Api&P=0&h=180" className="d-block w-800" alt="..." height={600} width={1800} />
    </div>
    <div className="carousel-item"> 
      <img src="https://tse3.mm.bing.net/th/id/OIP.7-zyZ2NnUnnVlzYKB2ym0QHaE7?pid=Api&P=0&h=180" className="d-block w-800" alt="..." height={600} width={1800} />
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
  )
}

export default Home
