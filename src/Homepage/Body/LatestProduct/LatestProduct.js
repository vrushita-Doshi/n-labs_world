import React from 'react'

import { BASE_URL } from '../../../_config/env'

import './style.scss'
import imgProduct1 from './images/product1.png'
import imgProduct2 from './images/product2.png'
import imgProduct3 from './images/product3.png'

export default class LatestProduct extends React.Component {

    constructor() {
        super()

        this.productList = []

    }

    async getDataFromApi() {
        let res = await fetch(BASE_URL + '/database/latest_products.json', { method: 'GET' })
        let data = await res.json()
        this.productList = data.data
        console.log(data.data)
        this.forceUpdate()
    }

    componentDidMount() {
        this.getDataFromApi()
    }

    render() {

        return <>

            <div class='latest_product_container main-margin '>

                <div class='container'>

                    <h2>LATEST PRODUCTS</h2>

                    {
                        this.productList.map((item, index) => {

                            let flag = (index + 1) % 2 == 0

                            return <>
                                <div class='vspacer4' />
                                <div class='fixWithGrid col2'>

                                    <div>
                                        <img src={BASE_URL + item['banner']} />
                                    </div>

                                    <div class={flag ? 'order-1 t-center' : 't-center'}>
                                        <h1>{item['title']}</h1>
                                        <div class='vspacer3' />
                                        <h4 class='text-normal'>{item['subtitle']}</h4>
                                        <div class='vspacer4' />                                        
                                        <button onClick={() => window.location = item['link']} >Learn More</button>                                        
                                    </div>

                                </div>

                            </>
                        })
                    }

                </div>

            </div>

        </>

    }

}