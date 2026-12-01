import React from 'react';
import SocialLogin from '../components/SocialLogin';
import FindUs from '../components/FindUs';
import QZone from '../components/QZone';

const RigthAside = () => {
    return (
        <div className='space-y-8'>
            <SocialLogin></SocialLogin>
            <FindUs></FindUs>
            <QZone></QZone>
        </div>
    );
};

export default RigthAside;