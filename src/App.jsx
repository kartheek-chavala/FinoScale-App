import React, { useEffect, useState } from 'react'
import datajson from './Data/FinancialData.json'
import NavBar from './components/NavBar'
import Table from './components/Table';
import AddForm from './components/AddForm';

function App() {
const sorted = [...datajson].sort((a, b) => 
  new Date(a.year) - new Date(b.year)
);


  let [financialData,setFinancialData]=useState(sorted)
  let [visible,setVisible]=useState(false)

  function AddFinantials(item) {
    setFinancialData([...financialData,item])
  }

  function changeVisibility() {
    setVisible(true)
  }
 
  return (
    <>
   <NavBar/>

   <div className="container-fluid">
    <div className="row">
      <div className="col mb-3 mt-3 border " style={{padding:'15px',fontStyle:'oblique'}}>
        <span  >✅FLEMING LABORATORIES LIMITED</span>
        <button className='btn btn-primary float-end' onClick={changeVisibility}>Add Latest Year Financials</button>
      </div>
    </div>
   </div>
   {visible?<AddForm AddFinantials={AddFinantials} setVisible={setVisible}/>: <Table financialData={financialData}/>}

   
    </>
  )
}

export default App