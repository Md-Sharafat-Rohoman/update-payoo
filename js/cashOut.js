document.getElementById('btn-cash-out').addEventListener('click',function(event){
    event.preventDefault();
    // console.log('sharafat rohoman')

    const cashOut = getInputFieldValueById('input-cash-out');
    const pinNumber = getInputFieldValueById('input-cash-out-pin');

    // isNaN
    if(isNaN(cashOut)){
        alert('faild to cash out');
        return;
    }



    if(pinNumber === 1234){
        const inputText = getTextFieldValueById('account-balance');
        if(inputText <= cashOut){
            alert('you do not have enough money to cash out');
            return;
        }


        const newBalance = inputText - cashOut;
        document.getElementById('account-balance').innerText = newBalance;

         // transection added
        const entry = document.createElement('p');
        entry.innerText = `added ${cashOut} TK . New Balance ${newBalance} TK`;

        document.getElementById('transection-container').appendChild(entry);
    }
    else{
        alert('not valid pin number')
    }



})