import React from 'react';

function Awards() {
    return ( 
        <div className='container'>
           <div className='row'>
             <div className='col-6'>
                <img src='media/images/largestBroker.svg ' className='mt-5'></img>
             </div>
             <div className='col-6 '>
                <h1 className='mt-3'>Largest Stock broker in India</h1>
                <p >2+ million Zerodha clients contribute to over 15% of all volumes in india daily by trading investing in :</p>
                <div className='row'>
                    <div className='col-6  p-5'>
                <ul>
                    <li>
                        <p>Futures and Options</p>
                    </li>
                     <li>
                        <p>Comodity derivatives</p>
                    </li>
                     <li>
                        <p>Currency derivatives</p>
                    </li>
                </ul>
                    </div>

                    <div className='col-6  p-5'>
                <ul>
                    <li>
                        <p>Stocks & IPOs</p>
                    </li>
                     <li>
                        <p>Direct mutual funds</p>
                    </li>
                     <li>
                        <p>Bonds and Goverment secureties</p>
                    </li>
                </ul>
                    </div>
                </div>
               <img src='media/images/pressLogos.png' style={{width:"90%"}}></img>
             </div>
           </div>
        </div>  
     );
}

export default Awards;