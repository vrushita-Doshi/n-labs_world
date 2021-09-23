import React from 'react'
import Home from './Homepage/Home'
import Products from './Products/Products'
import Category from './Products/Category/Category';
import Specifications from './Products/Specifications/Specifications';
import KnowUs from './KnowUs/KnowUs'
import DownloadPage from './DownloadsPage/DownloadsPage'

import ProcessData from './ProcessData/ProcessData'

import { BrowserRouter, Route, Switch } from 'react-router-dom'

function App() {

  return <>

    <BrowserRouter>

      <Switch>

        <Route path='/test' component={ProcessData} />
        <Route path='/downloads' component={DownloadPage} />
        <Route path='/aboutus' component={KnowUs} />
        <Route path='/products/:id/:id' component={Specifications} />
        <Route path='/products/:id' component={Category} />
        <Route path='/products' component={Products} />
        <Route path='/' component={Home} />

      </Switch>

    </BrowserRouter>

  </>

}


export default App;
