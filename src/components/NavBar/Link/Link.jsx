import React from 'react';

const Link = ({route}) => {
    return (
         <li className='mr-3 btn border-0 w-full md:w-auto mb-2 '><a href={route.path}>{route.label}</a></li>
    );
};

export default Link;