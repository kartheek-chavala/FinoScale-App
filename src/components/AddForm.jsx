import React, { useState } from 'react'

function AddForm({AddFinantials,setVisible}) {
  let data = {
    year: "",
    nature: "STANDALONE",
    stated_on: "2020-03-31",
    filing_type: "XBRL",
    filing_standard: "Schedule III",
    bs: {
      assets: {
        tangible_assets: "",
        producing_properties: "",
        intangible_assets: "",
        preproducing_properties: "",
        tangible_assets_capital_work_in_progress: "",
        intangible_assets_under_development: "",
        noncurrent_investments: "",
        deferred_tax_assets_net: "",
        foreign_curr_monetary_item_trans_diff_asset_account: "",
        long_term_loans_and_advances: "",
        other_noncurrent_assets: "",
        current_investments: "",
        inventories: "",
        trade_receivables: "",
        cash_and_bank_balances: "",
        short_term_loans_and_advances: "",
        other_current_assets: "",
        given_assets_total: ""
      },
      subTotals: {
                
                total_current_assets:""
    }

    }
  }
  let [financial, setFinancial] = useState(data)

 

  function handleInputs(e) {
    setFinancial({
      ...financial, bs: {
        ...financial.bs, assets: {
          ...financial.bs.assets, [e.target.name]: e.target.value
        }
      }
    })
  }
  // this below function for handling subTotals
  function handleInputs2(e) {
    setFinancial({
      ...financial, bs: {
        ...financial.bs, subTotals: {
          ...financial.bs.subTotals, [e.target.name]: e.target.value
        }
      }
    })
  }
  function handleSubmit(e) {
    e.preventDefault();
    if (!financial.year||!financial.bs.assets.tangible_assets||!financial.bs.assets.intangible_assets||!financial.bs.assets.tangible_assets_capital_work_in_progress||!financial.bs.assets.noncurrent_investments||!financial.bs.assets.deferred_tax_assets_net||!financial.bs.assets.long_term_loans_and_advances||!financial.bs.assets.other_noncurrent_assets||!financial.bs.assets.current_investments||!financial.bs.assets.inventories||!financial.bs.assets.trade_receivables||!financial.bs.assets.cash_and_bank_balances||!financial.bs.assets.short_term_loans_and_advances||!financial.bs.assets.other_current_assets||!financial.bs.subTotals.total_current_assets||!financial.bs.assets.given_assets_total) {
      alert('Please Fill The Data')
      return
    }
    AddFinantials({id:Date.now(),...financial})
   setVisible(false)
   localStorage.setItem('finantials', JSON.stringify(financial));
   
  // localStorage.clear()
  
   setFinancial(data)
    
  }
 

  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-5 m-auto">
            <div className="card">
            <div className="card-header bg-primary">
              <h3 className='text-center'>Add Financials</h3>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>

                {/* //net fixed Asssets */}
                <div className='mb-3'>
                  <label htmlFor="" className='form-label'>Year:</label>
                  <input type="text" className='form-control' value={financial.year} name='year' onChange={(e) => setFinancial({ ...financial, year: e.target.value })} />
                </div>
                <div className='mb-3'>
                  <label htmlFor="" className='form-label'>Tangible assets:</label>
                  <input type="text" className='form-control' value={financial.bs.assets.tangible_assets} name='tangible_assets' onChange={handleInputs} />
                </div>
                 <div className='mb-3'>
                  <label htmlFor="" className='form-label'>Intangible assets:</label>
                  <input type="text" className='form-control' value={financial.bs.assets.intangible_assets} name='intangible_assets' onChange={handleInputs} />
                </div>

                  <div className='mb-3'>
                  <label htmlFor="" className='form-label'>Capital Work In Progress:</label>
                  <input type="text" className='form-control' value={financial.bs.assets.tangible_assets_capital_work_in_progress} name='tangible_assets_capital_work_in_progress' onChange={handleInputs} />
                </div>

                {/* //Other non-current assetes */}
                <div className='mb-3'>
                  <label htmlFor="" className='form-label'>Non Current Investments:</label>
                  <input type="text" className='form-control' value={financial.bs.assets.noncurrent_investments} name='noncurrent_investments' onChange={handleInputs} />
                </div>
                <div className='mb-3'>
                  <label htmlFor="" className='form-label'>Net Defered Tax Assets:</label>
                  <input type="text" className='form-control' value={financial.bs.assets.deferred_tax_assets_net} name='deferred_tax_assets_net' onChange={handleInputs} />
                </div>
                <div className='mb-3'>
                  <label htmlFor="" className='form-label'>Long Term Loans and Advances:</label>
                  <input type="text" className='form-control' value={financial.bs.assets.long_term_loans_and_advances} name='long_term_loans_and_advances' onChange={handleInputs} />
                </div>
                <div className='mb-3'>
                  <label htmlFor="" className='form-label'>Other Non Current Assets:</label>
                  <input type="text" className='form-control' value={financial.bs.assets.other_noncurrent_assets} name='other_noncurrent_assets' onChange={handleInputs} />
                </div>

                {/* //Current Assets */}

                <div className='mb-3'>
                  <label htmlFor="" className='form-label'>Current Investments:</label>
                  <input type="text" className='form-control' value={financial.bs.assets.current_investments} name='current_investments' onChange={handleInputs} />
                </div>
                <div className='mb-3'>
                  <label htmlFor="" className='form-label'>Inventories:</label>
                  <input type="text" className='form-control' value={financial.bs.assets.inventories} name='inventories' onChange={handleInputs} />
                </div>
                <div className='mb-3'>
                  <label htmlFor="" className='form-label'>Trade Recievables:</label>
                  <input type="text" className='form-control' value={financial.bs.assets.trade_receivables} name='trade_receivables' onChange={handleInputs} />
                </div>
                <div className='mb-3'>
                  <label htmlFor="" className='form-label'>Cash And Bank Balances:</label>
                  <input type="text" className='form-control' value={financial.bs.assets.cash_and_bank_balances} name='cash_and_bank_balances' onChange={handleInputs} />
                </div>
                <div className='mb-3'>
                  <label htmlFor="" className='form-label'>Short Term Loans And Advances:</label>
                  <input type="text" className='form-control' value={financial.bs.assets.short_term_loans_and_advances} name='short_term_loans_and_advances' onChange={handleInputs} />
                </div>
                 <div className='mb-3'>
                  <label htmlFor="" className='form-label'>Other Current Assets:</label>
                  <input type="text" className='form-control' value={financial.bs.assets.other_current_assets} name='other_current_assets' onChange={handleInputs} />
                </div>



                {/* //it is in subTotals */}
                <div className='mb-3'>
                  <label htmlFor="" className='form-label'>Total Current Assets:</label>
                  <input type="text" className='form-control' value={financial.bs.subTotals.total_current_assets} name='total_current_assets' onChange={handleInputs2} />
                </div>

                <div className='mb-3'>
                  <label htmlFor="" className='form-label'>Total Assets:</label>
                  <input type="text" className='form-control' value={financial.bs.assets.given_assets_total} name='given_assets_total' onChange={handleInputs} />
                </div>

                   <input type="submit" value='Add Financials' className='btn btn-primary' />
              

              </form>
            </div>
          </div>
          </div>
          
        </div>
      </div>
    </>
  )
}

export default AddForm