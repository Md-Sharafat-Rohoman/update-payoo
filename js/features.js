// add Money
document.getElementById('btn-show-add-money').addEventListener('click',function(){
    // console.log('sharafat rohoman')
    showSectionById('cash-out-form')
    showSectionById('transection')



})


// cash out
document.getElementById('btn-show-add-money').addEventListener('click',function(){
    showSectionById('add-money-form');


})

document.getElementById('btn-show-cash-out').addEventListener('click',function(){
    showSectionById('cash-out-form');

})

document.getElementById('btn-show-transection').addEventListener('click',function(){
    showSectionById('show-transection')
})