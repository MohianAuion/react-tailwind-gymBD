import React from 'react';
import Feature from './Feature';

const PricingCard = ({pricing}) => {
    
    const{name, price, description, features}=pricing;
    return (
        <div className=' flex flex-col border-2 bg-blue-300 border-blue-950 rounded-xl p-7 mb-10 md:mb-5 '>
            
            <div>
                <h3 className='text-4xl font-semibold'>{name}</h3>
            <p className='text-xl text-blue-950 font-medium '>{price}</p>
            </div>

            <div className='bg-blue-700 text-white rounded-xl p-7 mt-3 flex-1'>
                <p className='text-xl font-medium mb-3'>
                    {description}
                </p>
                {
                    features.map((feature, index)=><Feature key={index} feature={feature} ></Feature>)
                }
            </div>
            <button className="btn w-full mt-4 text-base font-extrabold hover:bg-black hover:text-white">Subscribe</button>
        </div>
    );
};

export default PricingCard;