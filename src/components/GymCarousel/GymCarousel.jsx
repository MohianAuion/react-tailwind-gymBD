import React from 'react';

const GymCarousel = () => {
    return (
        <div className='mt-10'>
           <div  className='text-3xl text-white font-bold bg-blue-700 py-5 pl-8 w-[200px]  '>
             <h2>
                Be Fittt
            </h2>
           </div>

         <div className="carousel w-full md:w-auto h-[500px] mx-5 md:mx-16 mt-5 md:mt-5">
  <div id="slide1" className="carousel-item relative w-full">
    <img
      src="https://i.ibb.co.com/35xjbMpt/tipos-de-ejercicios-rutina-de-gym.jpg"
      className="w-full" />
    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
      <a href="#slide4" className="btn btn-circle">❮</a>
      <a href="#slide2" className="btn btn-circle">❯</a>
    </div>
  </div>
  <div id="slide2" className="carousel-item relative w-full">
    <img
      src="https://i.ibb.co.com/Vp3VX4Pb/Gym-structure-1080x675.png"
      className="w-full" />
    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
      <a href="#slide1" className="btn btn-circle">❮</a>
      <a href="#slide3" className="btn btn-circle">❯</a>
    </div>
  </div>
  <div id="slide3" className="carousel-item relative w-full">
    <img
      src="https://i.ibb.co.com/23xGNWKh/pexels-photo-9545914.avif"
      className="w-full" />
    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
      <a href="#slide2" className="btn btn-circle">❮</a>
      <a href="#slide4" className="btn btn-circle">❯</a>
    </div>
  </div>
  <div id="slide4" className="carousel-item relative w-full">
    <img
      src="https://i.ibb.co.com/HLsBx4jG/bodyscapes-img3.jpg"
      className="w-full" />
    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
      <a href="#slide3" className="btn btn-circle">❮</a>
      <a href="#slide1" className="btn btn-circle">❯</a>
    </div>
  </div>
</div>
        </div>
    );
};

export default GymCarousel;