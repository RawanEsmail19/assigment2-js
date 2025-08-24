var qout=["Be yourself; everyone else is already taken."
, "I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me at my best."
,"So many books, so little time."
, "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe."
 ,"You know you're in love when you can't fall asleep because reality is finally better than your dreams."
];

var x=6;
function cap(){
    var i=Math.floor(Math.random() * 5);
    if(i!= x){
       x=i;
       document.getElementById("qoute").innerHTML=qout[i];
    }
    else{
        var i=Math.floor(Math.random() * 5);
        x=i;
       document.getElementById("qoute").innerHTML=qout[i];
    }
}

