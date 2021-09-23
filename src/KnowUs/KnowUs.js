import React from 'react'
import Header from '../Homepage/Header/Header'
import Footer from '../Homepage/Footer/Footer'
import imgAboutUs from './about-us.jpeg'

import './style.scss'

export default class KnowUs extends React.Component {

    constructor() {
        super()
    }

    render() {

        return <>

            <Header isVariant={true} />
            <div class='know-us-page'>
                <div style={{ position: 'relative' }}>
                    <img src={imgAboutUs} class='banner' />
                    <h2 class='makeToCenter'>KNOW US</h2>
                </div>

                <div class='container main-margin'>
                    <p>The N Labs is a registered brand of <a target='__blank' href='http://hvmhv.in'>H V AND COMPANY</a> and Launched in 2019. With the presence of nearly three decades in India, HVC has a rich legacy of supplying an assortment of varied sound equipment. Our wide network of dealers/distributors is present across the country to serve the consumers incessantly.</p>
                    <p>N-Labs is a company built on a vision and zeal to design, manufacture, and serve new age audio products. Our aim has always been to deliver innovative high-quality audio equipment with best in class standards in all aspects.</p>
                    <p>From <a href="/products/Microphones">Microphones</a>,&nbsp;<a href="/products/Speakers+AND+HFS">Speakers</a>,&nbsp;<a href="/products/Amplifiers">Power Amplifiers</a>&nbsp;to&nbsp;<a href="/products/Line+array">Line Array Systems</a>,&nbsp;<a href='/products/Sub-woofers'>Sub-woofers</a>,&nbsp;<a href='/products/Cabinets'>Cabinets</a>. The N-Labs manufactures audio products for varied applications and everything is done in-house. This helps us in controlling the whole process and being a truly innovative and cost-effective Indian audio systems brand.</p>
                </div>

                <div class='container main-margin' style={{paddingTop: 0}}>
                    <h5 class='fixHeading' >OUR VISION</h5>
                    <p>N-Labs is a new age <a href="https://www.n-labs.co.in/">Professional Audio System</a> manufacturer and a global brand that aims to offer innovative products that will be delivered worldwide at the doorstep of our customers within the assured time. We are a pioneer in providing personalized installation support and OEM manufacturing facility which is deliverable worldwide.</p>
                </div>

            </div>
            <Footer />

        </>

    }

}