import React from 'react'
import Header from '../Homepage/Header/Header'
import Footer from '../Homepage/Footer/Footer'
import imgDownloads from './download_img.jpeg'
import './style.scss'

import { BASE_URL } from '../_config/env'

export default class DownloadsPage extends React.Component {

    constructor() {
        super()
        this.downloadList = null
    }

    async getDataFromApi() {
        let res = await fetch(BASE_URL + '/database/downloads.json', { method: 'GET' });
        let data = await res.json()
        this.downloadList = data['data']
        this.forceUpdate()
    }

    componentDidMount() {
        this.getDataFromApi()
    }

    render() {

        if (this.downloadList == null)
            return <></>

        return <>

            <Header isVariant />

            <div class='page-downloads'>

                <div style={{ position: 'relative' }}>
                    <img class='banner' src={imgDownloads} />
                    <h1 class='heading'>Downloads</h1>
                </div>

                <div class='container main-margin2'>
                    <div class='vspacer2' />
                    <div class='list'>
                        {
                            this.downloadList.map((item) => {
                                return <>
                                    <div>
                                        <a target="__blank" href={item['url']}><i class='fa fa-download' />&nbsp;&nbsp;{item['title']}</a>
                                    </div>
                                </>
                            })
                        }
                    </div>
                </div>

            </div>
            <Footer />

        </>

    }

}