document.getElementById('btn-add-money').addEventListener('click',function(event){
    event.preventDefault();


    const addMoney = getInputFieldValueById('input-add-money');
    const pinNumber = getInputFieldValueById('input-pin-number');
    // console.log(addMoney, pinNumber);
    // if(isNaN(addMoney){
    //     alert('faild to add money')
    // })
    if(isNaN(addMoney)){
        alert('faild to add money');
        return;
    }

    
    if(pinNumber === 1234){
        const inputText = getTextFieldValueById('account-balance');
        const newBalance = inputText + addMoney;
        document.getElementById('account-balance').innerText = newBalance;

        // transection added
        const entry = document.createElement('p');
        entry.innerText = `added ${addMoney} TK . New Balance ${newBalance}`;

        document.getElementById('transection-container').appendChild(entry);
    }
    else{
        alert('faild ta add the money')
    }



})