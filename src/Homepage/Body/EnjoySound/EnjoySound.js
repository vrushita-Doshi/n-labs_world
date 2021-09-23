import React from 'react'
import './style.scss'

import imgProduct from './product.png'

export default function EnjoySound() {

    return <>

        <div class='vspacer4' />

        <div class='enjoy_sound_container main-margin container'>

            <div class='fixWithGrid col2'>

                <div>
                    <h3>ENJOY SOUND TO THE FULLEST</h3>
                    <div class='vspacer2' />
                    <p>People love to be heard, whether they are speaking or playing music. At a weekend party, or to celebrate a personal milestone, festival time, weddings, corporate events, political rallies, or sports events; whether you want to play music for all to swing it, or just make announcements, deliver speeches, offer felicitations or prayers, you need a superb and professional sound system with wireless microphones, best. </p>
                    <div class='vspacer3' />
                    <a href='#'>DOWNLOAD CATALOGUE <i class='fa fa-angle-right' /></a>
                </div>

                <div class='align-right'>
                    <img src={imgProduct} />
                </div>

            </div>

        </div>

    </>

}