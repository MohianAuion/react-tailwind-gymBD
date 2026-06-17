import { CircleCheckBig } from 'lucide-react';
import React from 'react';

const Feature = ({feature}) => {
    console.log(feature)
    return (
        <div className='font-medium flex gap-2 pb-3'>
            <CircleCheckBig></CircleCheckBig> {feature}
        </div>
    );
};

export default Feature;