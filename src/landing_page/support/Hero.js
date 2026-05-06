import React from 'react'

function Hero() {
    return (
        <section className='container-fluid' id='supportHero'>
            <div className='p-3' id='supportWrapper'>
                <h4>Support Portal</h4>
                <a href=''>Track Tickets</a>
            </div>
            <div className='row p-5 m-3'>
                <div className='col-6 p-5'>
                    <h1 className='fs-3'>Search for an answer or browse help topics<br/> to create a tickets</h1>
                    <input className='mb-3 mt-3' placeholder='Eg: how do i activate F&O, why is my order getting rejected...'/><br/>
                    <a href=''>Track account opening</a>&nbsp;&nbsp;
                    <a href=''>Track segment activation</a>&nbsp;&nbsp;
                    <a href=''>Intraday margins</a>&nbsp;&nbsp;
                    <a href=''>Kite user manual</a>
                </div>
                <div className='col-6 p-5'>
                    <h1 className='fs-3'>Featured</h1>
                    <ol>
                        <li><a href=''>Current takeovers and Delisting - january 2024</a></li>
                        <li><a href=''>Latest Intraday leverages - MIS & CO</a></li>
                    </ol>
                </div>
            </div>
        </section>
    );
}

export default Hero;