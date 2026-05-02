import React from 'react';
import Hero from '../../Hero/Hero';
import Service from '../Service/Service';
import About from '../About/About';
import Apporment from '../../Apporment/Apporment';

const Home = () => {
    return (
        <div>
           <Hero></Hero>
          <Service></Service>
          <Apporment></Apporment>
          <About></About>
          
        </div>
    );
};

export default Home;