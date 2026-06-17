import React, { use } from 'react';
import PricingCard from '../PricingCard/PricingCard';

const PricingOptions = ({pricingPromise}) => {
    
    const pricingData=use(pricingPromise);
    return (
       <div>

         <h2 className='text-5xl text-center mt-16 font-extrabold'>
            Get Our Membership
        </h2>

        <div className='md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 mx-20 mt-7'>
            {
              pricingData.map(pricing=><PricingCard key={pricing.id} pricing={pricing}> </PricingCard>)  
            }
        </div>
       </div>
    );
};

export default PricingOptions;