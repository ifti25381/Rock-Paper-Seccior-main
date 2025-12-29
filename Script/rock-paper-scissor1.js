function playGame(playerMove) {
    const choices = ['rock', 'paper', 'scissor'];
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    let result = '';
    if (playerMove === computerChoice) {
        result = 'tie';
    } else if (
        (playerMove === 'rock' && computerChoice === 'scissor') ||
        (playerMove === 'paper' && computerChoice === 'rock') ||
        (playerMove === 'scissor' && computerChoice === 'paper')
    ) {
        result = 'You win';
    } else {
        result = 'You lose';
    }

    console.log('Player:', playerMove);
    console.log('Computer:', computerChoice);
    console.log('Result:', result);

    document.querySelector('.move').innerHTML = result;
    document.querySelector('.result').innerHTML = `You picked ${playerMove}, Computer chose ${computerChoice}`;
}
