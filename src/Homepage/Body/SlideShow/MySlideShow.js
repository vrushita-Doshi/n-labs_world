import React from 'react'
import { Slide as Slider } from 'react-slideshow-image'
import './style.scss'

import img1 from '../../../Media/slider/1.jpg'
import img2 from '../../../Media/slider/2.jpg'
import img3 from '../../../Media/slider/3.jpg'
import img4 from '../../../Media/slider/4.jpg'
import img5 from '../../../Media/slider/5.jpg'

export default class MySlideShow extends React.Component {

    constructor() {
        super()

        this.slideImages = [
            {
                url: img1,
                title: 'Get high fidelity<br />sound and Next generation audio',
                redirect: '/products/Amplifiers'                                
            },
            {
                url: img2,
                title: 'CLEAR SOUND ZERO, <br /> DISTORTION',
                redirect: '/products/Microphones'
            },
            {
                url: img3,
                title: 'Whatever is your requirement<br/>we have it',
                redirect: '/products/Speakers+AND+HFS'
            },
            {
                url: img4,
                title: 'EXCELLENT PRECISION LASER CUTTING FOR THAT INTERNATIONAL LOOK',
                redirect: '/products/Cabinets'
            },
            {
                url: img5,
                title: 'THE UNIQUE ALL WEATHER CABINETS',
                redirect: '/products/Cabinets'
            }
        ];
       
        this.sliderSettings = {
            indicators: true,
            autoplay: true,
            arrows: false,
            // indicators: i => (<div className="indicator"></div>)
        }

    }

    render() {

        return <>

            <div class='my-slide-show'>
                <Slider {... this.sliderSettings} className='slider' easing="ease">

                    {
                        this.slideImages.map((item) => {

                            return <>
                                <div className="slider-item">
                                    <img src={item['url']} />
                                    <div class='text'>
                                        <h1 dangerouslySetInnerHTML={{ __html: item['title'] }}></h1>
                                        <div class='vspacer4' />
                                        <div class='align-center'>
                                            <a href={item['redirect']}><h5>KNOW MORE <i class='fa fa-arrow-right' /></h5></a>
                                        </div>
                                    </div>
                                </div>
                            </>
                        })
                    }

                </Slider>
                {/* <BottomArrow /> */}
            </div>

        </>

    }

}

function BottomArrow() {

    return <>
        <div class='fixArrowToBottom'>
            <svg width="100%" height='10%' viewBox="0 0 1440 645" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 0H1440V560.751L720 645L0 560.751V0Z" fill="black" />
            </svg>
        </div>
    </>

}