
var M = [
  {a:"The Turing Test",y:"1950",f:"Can you tell a machine from a human in chat?",c:["I’m a game with no board and no dice.", "A judge chats by text with a hidden human and a hidden machine.", "If the judge can’t tell which is which, the machine passes.", "Year: 1950. I’m named after a British mathematician, Alan ___."]},
  {a:"John McCarthy, the “Father of AI”",y:"1955–56",f:"He coined the term “Artificial Intelligence” and organised the Dartmouth workshop.",c:["I’m a person, not a machine. I was a computer scientist from the USA.", "I invented a programming language called Lisp.", "I organised the famous 1956 workshop at Dartmouth College.", "I coined the term “Artificial Intelligence” in 1955. Many call me the Father of AI."]},
  {a:"ELIZA",y:"1966",f:"People opened up to it, even though it understood nothing.",c:["I never understood a single word you said.", "I was built at MIT.", "I turned your sentences into questions, like a therapist.", "Year: 1966. I was the first famous chatbot."]},
  {a:"If-Then Rules (Expert Systems)",y:"1970s–80s",f:"Rule-based systems helped doctors and banks, but broke on surprises.",c:["I’m a sentence with two halves. The second half only happens if the first is true.", "Programmers wrote thousands of me by hand to copy an expert’s knowledge.", "Doctors and banks used systems full of me in the 1980s.", "Ask a rule-based expert system something unexpected and it breaks. What am I?"]},
  {a:"Deep Blue",y:"1997",f:"It beat Garry Kasparov by checking millions of moves per second.",c:["I’m a computer, famous for a game with 64 squares.", "I could check millions of moves every second.", "I was built by IBM.", "Year: 1997. I beat the world champion Garry Kasparov."]},
  {a:"Machine Learning",y:"1990s and today",f:"Instead of hand-written rules, it learns patterns from examples.",c:["Nobody gives me the rules. I find them myself.", "I learn from lots of examples, like thousands of cat photos.", "The more data I get, the better I usually become.", "Spam filters and recommendations use me. Deep learning is my big, many-layered cousin."]},
  {a:"AlphaGo",y:"2016",f:"Its famous “move 37” surprised the experts.",c:["I played an ancient game with black and white stones.", "I learned partly by playing against myself millions of times.", "I was made by DeepMind.", "Year: 2016. I beat the champion Lee Sedol."]},
  {a:"ChatGPT",y:"2022",f:"Millions of people tried it within days.",c:["Millions of people met me in just a few days.", "I can write essays, explain topics and help with code.", "I arrived in late 2022.", "I’m a chatbot made by OpenAI, and my name has GPT in it."]}
];

var $ = function(x) {
  return document.getElementById(x);
};

var i = 0, k = 1, done = false, sc = 0, sa = 0;

function load() {
  done = false;
  k = 1;
  $("fin").style.display = "none";
  $("ans").style.display = "none";
  $("play").style.display = "block";
  draw();
}

function draw() {
  var m = M[i];

  $("no").textContent = "Mystery " + (i + 1) + " of " + M.length;
  $("pt").textContent = done ? "" : "Worth " + (5-k) + " point" + (5-k > 1 ? "s" : "") + " now";

  $("clues").innerHTML = m.c.map(function(c,j) {
    return '<div class="clue' + (j < k ? "" : " hid") + '">' +
      (j < k ? (j + 1) + ". " + c : "…") +
      "</div>";
  }).join("");

  $("sc").textContent = sc;
  $("sa").textContent = sa;

  $("rv").disabled = done || k >= 4;
  $("ok").disabled = done;
  $("no2").disabled = done;
  $("nx").disabled = !done;
}

function reveal(good) {
  done = true;
  var m = M[i];

  $("play").style.display = "none";

  var a = $("ans");
  a.style.display = "block";
  a.innerHTML = (good ? "🎉 " : "🤖 ") + m.a + " (" + m.y + ")" +
    "<small>" + m.f + "</small>";

  draw();
}

$("rv").onclick = function() {
  if (k < 4) {
    k++;
    draw();
  }
};

$("ok").onclick = function() {
  sc += 5 - k;
  reveal(true);
};

$("no2").onclick = function() {
  sa += 2;
  reveal(false);
};

$("nx").onclick = function() {
  if (i < M.length - 1) {
    i++;
    load();
  } else {
    end();
  }
};

function end() {
  $("play").style.display = "none";
  $("ans").style.display = "none";

  var f = $("fin");
  f.style.display = "block";

  var v = sc > sa
    ? "🏆 The class beat the AI!"
    : sc < sa
      ? "🤖 The AI wins this time!"
      : "🤝 It’s a tie!";

  f.innerHTML = v + "<br>Class " + sc + " – AI " + sa +
    "<br><br><button class='d' onclick='i=0;sc=0;sa=0;load()'>↺ Play again</button>";

  $("no").textContent = "Game over";
  $("pt").textContent = "";
  $("nx").disabled = true;
  $("rv").disabled = true;
  $("ok").disabled = true;
  $("no2").disabled = true;
}

load();
