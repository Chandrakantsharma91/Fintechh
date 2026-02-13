import React from 'react';

function Universe() {
    return (
        <div className='container mt-5'>
            <div className='row '>
                <h1 className='text-center fs-3'>The Zerodha Universe</h1>
                <p className='text-center mt-4 text-muted'><b>Extend your trading and investment experience even further with our partner platforms</b></p>
                <div className='col-4 p-5  mt-5  text-center '>
                    <img src='media\images\zerodhaFundhouse.png' style={{width:"60%"}} />
                    <p className='text-small text-muted mt-3 ' style={{fontSize:"0.9em"}}>
                        Our asset management venture
                        that is creating simple and transparent index
                        funds to help you save for your goals.
                    </p>
                </div>
                <div className='col-4 p-5 mt-5 text-center'>
                    <img src='media\images\sensibullLogo.svg' style={{width:"60%"}} />
                    <p className='text-small text-muted  mt-3 ' style={{fontSize:"0.9em"}}>
                        Options trading platform that lets you
                        create strategies, analyze positions, and examine
                        data points like open interest, FII/DII, and more.
                    </p>
                </div>
                <div className='col-4 p-5  mt-5 text-center'>
                    <img src='media\images\goldenpiLogo.png' style={{width:"50%"}}/>
                    <p className='text-small text-muted  mt-3' style={{fontSize:"0.9em"}}>
                        Investment research platform
                        that offers detailed insights on stocks,
                        sectors, supply chains, and more.
                    </p>
                </div>
                <div className='col-4 p-5  mt-5 text-center'>
                    <img src='media\images\streakLogo.png'style={{width:"50%"}} />
                    <p className='text-small text-muted  mt-3'style={{fontSize:"0.9em"}}>
                        Systematic trading platform
                        that allows you to create and backtest
                        strategies without coding.</p>
                </div>
                <div className='col-4 p-5  mt-5 text-center'>
                    <img src='media\images\smallcaseLogo.png'style={{width:"60%"}} />
                    <p className='text-small text-muted  mt-3' style={{fontSize:"0.9em"}}>
                        Thematic investing platform
                        that helps you invest in diversified
                        baskets of stocks on ETFs.</p>
                </div>
                <div className='col-4 p-5  mt-5 text-center'>
                    <img src='media\images\dittoLogo.png' style={{width:"30%"}}/>
                    <p className='text-small text-muted  mt-3' style={{fontSize:"0.9em"}}>
                        Personalized advice on life
                        and health insurance. No spam
                        and no mis-selling.</p>
                </div>
                <button className='p-2 btn btn-primary fs-5 mt-4'  style={{width :"13%", margin : "0 auto"}}>Sign up for free</button>

            </div>
        </div>
    );
}

export default Universe;