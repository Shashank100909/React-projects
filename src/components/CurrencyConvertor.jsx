import './CurrencyConvertor.css' 

function CurrencyInput({fromORto}) {

  let url = `https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/${currency}.json`
   return (
    <div className='component'>
      <div className='heading'>
      <label className='text'>{fromORto}</label>
      <select name="" id="select">
            <option></option>
          </select>
          </div>
      <div>
        <input type="number" />
        <div></div>
      </div>
    </div>
   )
}

export default CurrencyInput