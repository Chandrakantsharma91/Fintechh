import React from 'react'

function Hero() {
    return (
        <div className='container '>
            <div className='row mt-5'>
                
                <nav class="navbar bg-body-tertiary">
                    <form class="container-fluid mt-3 "  style={{width:"80%", marginRight:"16%", }}>
                       <h2 className='' >Support Portal
                      </h2>
                        <div class="input-group">
                            <span class="input-group-text" id="basic-addon1"><i class="fa-solid fa-magnifying-glass fa-sm"></i></span>
                            <input type="text" class="form-control" placeholder="Eg: How do i open my account , How do i activate F&Q..." aria-label="Username" aria-describedby="basic-addon1"/>
                        </div>
                    </form>
                </nav>
            </div>
        </div>
    );
}

export default Hero;
