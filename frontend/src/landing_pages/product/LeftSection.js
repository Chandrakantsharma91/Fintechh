import React from 'react';

function LeftSection({ 
    imageURL,
    productName,
    productDescription,
    tryDemo,
    learnMore,
    googlePlay,
    appStore }) {
    return (

        <div className='container '>
            <div className='row '>
                <div className='col-6 p-5 '>
                     <img className='mt-5' src={imageURL} style={{width:"80%"}} />
                    
                </div>
                <div className='col-6 p-5 mt-5 '>
                    <h1 className='mt-5 fs-4'>{productName}</h1>
                    <p className='fs-6 text-muted'>{productDescription}</p>
                    <div>
                         <a href={tryDemo} style={{textDecoration:"none"}}>{tryDemo}</a>
                         <a href={learnMore} style={{marginLeft:"50px", textDecoration:"none"}}>{learnMore}</a>
                    </div>
                     <div className='mt-3'>
                        <a href={googlePlay}><img src='media\images\googlePlayBadge.svg'/></a>
                        <a href={appStore} style={{marginLeft:"50px"}}><img src='media\images\appstoreBadge.svg'/></a>
                     </div>
                    
                </div>
                
            </div>
        </div>
    );
}

export default LeftSection;