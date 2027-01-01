let score = JSON.parse(localStorage.getItem('score')) ||{
        wins :0,
        losses : 0,
        ties :0,
        result :'',
       };
       updateScoreElements();
       /*if(!score){
        score = {
          wins:0,
          losses:0,
          ties:0
        };
       }*/
      
     
     
      function playgame(playerMove){
        const computerMove = pickComputermove();
        let result='';
        if(playerMove==='scissors'){
          
          if(computerMove === 'paper'){
                          score.result = 'won';
                            
                          }
                          else if (computerMove === 'scissors' ){
                            score.result = 'Tie';
                          
                          }
                          else if(computerMove === 'rock')
                          {
                            score.result = 'loss';

                          }

                         
                  
        }
        else if(playerMove==='paper'){
          if(computerMove === 'paper'){
                score.result = 'Tie';
                  
                }
                else if (computerMove === 'scissors' ){
                 score.result = 'loss';
                 
                }
                else if(computerMove === 'rock')
                {
                  score.result = 'won';

                }


        }
        else if(playerMove==='rock'){
          if(computerMove === 'rock'){
                        score.result = 'Tie';
                      }
                      else if(computerMove === 'paper') {
                       score.result = 'loss';

                      }
                      else if(computerMove === 'scissors'){
                        score.result = 'won';
                      }

        }
        if (score.result=== 'won'){
          score.wins+=1;

        }
        else if(score.result === 'loss'){
          score.losses+=1;

        }
        else if(score.result==='Tie'){
          score.ties+=1;
        }

            localStorage.setItem('score',JSON.stringify(score));
            updateScoreElements();
             document.querySelector('.js-moves').innerHTML = ` You <img src="images/${playerMove}-emoji.png" class="move-icon">
      <img src="images/${computerMove}-emoji.png" class="move-icon">Computer`;
        
         
      }
      function pickComputermove(){
        let computerMove='';
        const randomNumber = Math.random();
                  
                  if(randomNumber >=0 && randomNumber <1/3){

                    computerMove = 'rock';
                  }
                  else if(randomNumber >=1/3 && randomNumber <=2/3){
                  computerMove = 'paper';
                  }
                  else{
                    computerMove = 'scissors';
                  }

                    return computerMove;
      }
      function updateScoreElements(){
        document.querySelector('.js-score')
        .innerHTML = `Wins : ${score.wins}, losses : ${score.losses}, ties : ${score.ties}`;
        document.querySelector('.js-result').innerHTML= score.result;
       

      }
