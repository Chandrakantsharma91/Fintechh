import React from 'react';

function RightSection({ 
    imageURL,
    productName,
    productDescription,
    learnMore,}) {
    return ( 
       <div className='container '>
            <div className='row '>
                <div className='col-6 p-5 mt-5 '>
                    <h1 className='mt-5 fs-4'>{productName}</h1>
                    <p className='fs-6 text-muted'>{productDescription}</p>
                    <div>
                         <a href={learnMore} style={{ textDecoration:"none"}}>{learnMore}<i class="fa-solid fa-arrow-right"></i></a>
                    </div>
                    
                </div>
                <div className='col-6 '>
                     <img src={imageURL} style={{width:"90%"}} />
                    
                </div>
            </div>
        </div>
     );
}

export default RightSection;