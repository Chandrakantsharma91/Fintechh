import React from 'react';
import Hero from './Hero';
import Awards from './Awards';
import Stats from './Stats';
import Pricing from './Pricing';
import Education from './Education';
import OpenAcc from '../OpenAccount';


function HomePage() {
    return ( 
        <>   
            <Hero  />
            <Awards />
            <Stats />
            <Pricing />
            <Education />
            <OpenAcc />
        </>
     );
}

export default HomePage;