let jokeBtn = document.querySelector("#jokeNext");
jokeBtn.addEventListener("click", function(){
    const params = new URL(window.location.href).searchParams;  
    let joke_state = params.get('joke_state');
    if(!joke_state || joke_state>=5){
        joke_state = 0;
    }
    console.log(`joke_state is ${joke_state}`);
    window.location.href = `./index.php?joke_state=${Number(joke_state)+1}`;
})