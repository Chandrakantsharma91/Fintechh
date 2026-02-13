import React from 'react'

function Hero() {
    return (
        <div className='container '>
            <div className='row p-5 mt-5 mb-5'>
                <h1 className='fs-3 text-center '>Open a free demat and trading account online<br /></h1>
                <h6 className=' fs-4 text-center mt-3 text-muted'>  Start investing brokerage free and join a community of 1.6+ crore investors and traders</h6>
            </div>

             <div className='row text-muted ' >
                <div className='col-6 p-5'>
                  <img src='media\images\signup.png'/>
                </div>
                <div className='col-6  p-5'>
                    <p> In addition, we run a number of popular open online educational and community initiatives to empower retail traders and investors. </p>

                   <p> <a href='' style={{textDecoration: "none"}}>Rainmatter</a>, our fintech fund and incubator, has invested in several fintech startups with the goal of growing the Indian capital markets.</p>

                   <p> And yet, we are always up to something new every day. Catch up on the latest updates on our blog or see what the media is saying about us or learn more about our business and product philosophies.</p>
                    
                </div>
            </div>

        </div>
    );
}

export default Hero;