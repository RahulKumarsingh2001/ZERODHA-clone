import React from 'react';

function Education() {
    return (
        <div className='container mt-5'>
            <div className='row'>
                <div className='col-6'>
                    <img style={{width:"65%"}} src='media/images/education.svg'/>
                </div>
                <div className='col-6 mt-3'>
                    <h1 className='mb-4 fs-2'>Free and open market education</h1>
                    <p className='mb-3'>Varsity the largest online stock market education book in the world covering everything from the basic to advance trading</p>
                    <a className='mx-3' style={{textDecoration:"none"}} href=''>Versity<i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                    <p className='mb-3 mt-3'>TradingQ&A, the most active trading and investment community in india for all your market related queries</p>
                    <a className='mx-3 mb-3' style={{textDecoration:"none"}} href=''>TradingQ&A<i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                </div>
                
            </div>
        </div>
    );
}

export default Education;