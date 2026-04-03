import React from 'react'

function Table({financialData}) {
  
//  console.log(financialData[0]);
 
  
  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col">
           <table className="table table-bordered">
    
    {/* HEADERS */}

    <thead className="table-light">
      <tr>
        <th>Particulars</th>
      
        { financialData.map((item,index)=><th key={index}>📅{item.year}</th>)}
      </tr>
    </thead>

    <tbody>

       {/* ASSETS  */}
      <tr className="section-header">
        <td><b>Assets</b></td>
        <td colSpan={7}></td>
      </tr>

       {/* NET FIXED ASSETS  */}
      <tr className="sub-header">
        <td><b>Net Fixed Assets</b></td>
        <td colSpan={7}></td>
      </tr>

      <tr>
        <td>Tangible Assets</td>
       
       {financialData.map((item,index)=>  <td className="text-right" key={index}>{item.bs.assets.tangible_assets}.00</td>)}
      </tr>

      <tr>
        <td>Intangible Assets</td>
        
        {financialData.map((item,index)=>  <td className="text-right" key={index}>{item.bs.assets.intangible_assets}.00</td>)}
      </tr>

      <tr>
        <td> TotalNet Fixed Assets</td>
     
        {financialData.map((item,index)=>  <td className="text-right" key={index}>{Number(item.bs.assets.intangible_assets)+Number(item.bs.assets.tangible_assets)}.00</td>)}
     
      </tr>

      <tr>
        <td><b>Capital Work in Progress</b></td>
        
         {financialData.map((item,index)=>  <td className="text-right" key={index}>{item.bs.assets.tangible_assets_capital_work_in_progress?item.bs.assets.tangible_assets_capital_work_in_progress:0}.00</td>)}
     
      </tr>

     

      {/* //OTHER NON  CURRENT ASSETS */}
      <tr className="sub-header">
        <td><b>Other Non-current Assets</b></td>
        <td colSpan={7}></td>
      </tr>

      <tr>
        <td>Non Current Investments</td>
        {financialData.map((item,index)=>  <td className="text-right" key={index}>{item.bs.assets.noncurrent_investments}.00</td>)}
     
       
      </tr>
       <tr>
        <td>netDeferred Tax Assets</td>
         {financialData.map((item,index)=>  <td className="text-right" key={index}>{item.bs.assets.deferred_tax_assets_net?item.bs.assets.deferred_tax_assets_net:0}.00</td>)}
     
      </tr>

      <tr>
        <td>Long Term Loans & Advances</td>
         {financialData.map((item,index)=>  <td className="text-right" key={index}>{item.bs.assets.long_term_loans_and_advances}.00</td>)}
     
      </tr>
       <tr>
        <td>Other Non Current assets</td>
         {financialData.map((item,index)=>  <td className="text-right" key={index}>{item.bs.assets.other_noncurrent_assets?item.bs.assets.other_noncurrent_assets:0}.00</td>)}
     
      </tr>

      <tr>
        <td>Total Other Non-current Assets</td>
        {financialData.map((item,index)=>  <td className="text-right" key={index}>{Number(item.bs.assets.noncurrent_investments)+Number(item.bs.assets.deferred_tax_assets_net)+Number(item.bs.assets.long_term_loans_and_advances)+Number(item.bs.assets.other_noncurrent_assets)}.00</td>)}
     
      </tr>

      
      <tr className="sub-header">
        <td colSpan="7"><b>Current Assets</b></td>
      </tr>
       <tr>
        <td>Current Investments</td>
         {financialData.map((item,index)=>  <td className="text-right" key={index}>{item.bs.assets.current_investments}.00</td>)}
     
      </tr>

      <tr>
        <td>Inventories</td>
        {financialData.map((item,index)=>  <td className="text-right" key={index}>{item.bs.assets.inventories}.00</td>)}
     
      </tr>

      <tr>
        <td>Trade Receivables</td>
       {financialData.map((item,index)=>  <td className="text-right" key={index}>{item.bs.assets.trade_receivables}.00</td>)}
     
      </tr>

      <tr>
        <td>Cash & Bank Balances</td>
        {financialData.map((item,index)=>  <td className="text-right" key={index}>{item.bs.assets.cash_and_bank_balances}.00</td>)}
     
      </tr>
       <tr>
        <td>Short Term Loans And Advances</td>
       {financialData.map((item,index)=>  <td className="text-right" key={index}>{item.bs.assets.short_term_loans_and_advances}.00</td>)}
     
      </tr>
       <tr>
        <td>Other Current Assets</td>
        {financialData.map((item,index)=>  <td className="text-right" key={index}>{item.bs.assets.other_current_assets}.00</td>)}
     
      </tr>
       <tr>
        <td>Total Current Assets</td>
         {financialData.map((item,index)=>  <td className="text-right" key={index}>{item.bs.subTotals.total_current_assets?item.bs.subTotals.total_current_assets:0}.00</td>)}
     
      </tr>

      <tr>
        <td><strong>Total Assets</strong></td>
 {financialData.map((item,index)=>  <td className="text-right" key={index}><b>{item.bs.assets.given_assets_total}.00</b></td>)}
     
      </tr>

    </tbody>
  </table>
          </div>
        </div>
      </div>
    </>
  )

}

export default Table