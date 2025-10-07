import React from 'react'
import { MDBCarousel, MDBCarouselItem, MDBCarouselCaption } from 'mdb-react-ui-kit';

const Carousel = () => {
  return (
    <MDBCarousel showIndicators showControls >
      <MDBCarouselItem itemId={1}> 
        <img src="/images/sil.jpg" className='d-block w-100 ' alt='...'
 />
        <MDBCarouselCaption>
          <h5 style={{color:'#f8f6f6ff', textShadow:"2px 2px 8px black"}}>Shine Every Day</h5>
          <p style={{color:'#f1edecff', textShadow:"2px 2px 8px black"}}>Discover timeless pieces that bring out your inner sparkle.</p>
        </MDBCarouselCaption>
      </MDBCarouselItem>

      <MDBCarouselItem itemId={2}>
        <img src="/images/man.jpg" className='d-block w-100 ' alt='...' 
     />
        <MDBCarouselCaption>
          <h5 style={{color:'#faf6f6ff', textShadow:"2px 2px 8px black"}}>Style That Speaks</h5>
          <p style={{color:'#fffcfcff', textShadow:"2px 2px 8px black"}}>Upgrade your wardrobe with the latest trends and bold essentials.</p>
        </MDBCarouselCaption>
      </MDBCarouselItem>

      <MDBCarouselItem itemId={3}>
        <img src="/images/elect.jpg" className='d-block w-100 ' alt='...' 
/>
        <MDBCarouselCaption>
          <h5 style={{color:'#fdfdfdff', textShadow:"2px 2px 8px black"}}>Smart Tech, Smarter Living</h5>
          <p style={{color:'#faf9f9ff', textShadow:"2px 2px 8px black"}}>Find the best gadgets that make life easier and more exciting.</p>
        </MDBCarouselCaption>
      </MDBCarouselItem>
    </MDBCarousel>
  );
}


export default Carousel
