import React, { createRef } from 'react'

export default class ProcessData extends React.Component {

    constructor() {
        super()

        this.input = createRef()
        this.output = createRef()        
    }

    convertData() {
        let str = this.input.current.value
        let a = str.split('\n')
        a = a.map((item) => {
            return item.split('\t')
        })        
        a = a.map((pair) => {
            return { label: pair[0], value: pair[1] }
        })
        a = JSON.stringify(a)
        a = String(a).replaceAll('[{', '[\n{')
        a = String(a).replaceAll('}]', '}\n]')
        a = String(a).replaceAll('},', '},\n')
        this.output.current.value = a
    }

    render() {

        return <>

            <div class='container main-margin2'>

                <h4>Convert Data</h4>
                <textarea ref={this.input} />
                <div class='vspacer3' />
                <button onClick={() => this.convertData()} >Process</button>
                <div class='vspacer3' />
                <h5>Processed output: </h5>
                <textarea ref={this.output} cols={150} rows={10} />


            </div>
        </>

    }

}