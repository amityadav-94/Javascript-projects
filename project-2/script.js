let calculation = '';
      let history=[];

      function updateCalculation(value) {
        calculation += value;
        displayCalculation(calculation);


      }
      function displayCalculation(value){
        document.querySelector('.steps').innerHTML=value;


      }
      function calculateResult(){
        if(calculation==='')return;
        const expression = calculation;
        const result = eval(calculation);
        history.push(`${calculation} = ${result}`);
        calculation = String(result);
        displayCalculation(calculation);
        renderHistory();
      }
      function renderHistory()
      {
let historyHtml = '';
for(let i =0;i<history.length;i++){
    historyHtml += `<p>${history[i]} </p>`;
      }
      document.querySelector('.history-list').innerHTML =historyHtml;
    }
  function clearHistory()
{
  history=[];
  renderHistory();
}
function toggleHistory(){
     const historySection = document.querySelector('.history-section');
     const toggleButton = document.querySelector('.toggle-btn');
     if(historySection.style.display === 'none'){
      historySection.style.display = 'block';
      toggleButton.innerHTML='Hide History';

     }
     else{
      historySection.style.display ='none';
      toggleButton.innerHTML='show History';
     }
      }