const learningCards = [
  {
    title: "Mental Health Awareness",
    icon: "01",
    summary: "Mental health is part of everyday wellness, not only something to think about during a crisis.",
    details: "Mental health includes thoughts, emotions, relationships, stress response, decision-making, and the ability to handle daily responsibilities. A healthy mental health routine can include sleep, movement, breaks, connection, and asking for help when needed.",
    points: ["Mental health matters every day.", "It affects choices, learning, relationships, and energy.", "Support can be useful before a problem becomes severe."]
  },
  {
    title: "Stress Basics",
    icon: "02",
    summary: "Stress is the body's response to pressure, change, or challenge.",
    details: "Stress can be helpful in small amounts because it can motivate action. Too much stress for too long can affect sleep, mood, focus, appetite, and physical comfort. Healthy stress management starts with noticing the signs early.",
    points: ["Stress can be physical and emotional.", "Planning and breaks can lower pressure.", "Long-term stress deserves attention."]
  },
  {
    title: "Anxiety Signals",
    icon: "03",
    summary: "Anxiety can show up through thoughts, body sensations, and avoidance.",
    details: "Common anxiety signs include racing thoughts, repeated worry, fast heartbeat, restlessness, stomach discomfort, or avoiding situations. These signs do not mean someone is weak. They are signals that the body may need calm, support, or a practical next step.",
    points: ["Anxiety can feel physical.", "Avoidance can make fear grow.", "Grounding and support can help."]
  },
  {
    title: "Mood and Emotions",
    icon: "04",
    summary: "Emotions are information, and moods can change throughout life.",
    details: "Everyone has difficult emotions sometimes. Sadness, anger, fear, and frustration can be normal. If a low mood lasts a long time, affects daily life, or creates safety concerns, it is important to reach out to a trusted person or professional.",
    points: ["Feelings are not failures.", "Naming emotions can make them easier to manage.", "Long-lasting mood changes need care."]
  },
  {
    title: "Healthy Coping Skills",
    icon: "05",
    summary: "Coping skills are actions people use to handle difficult moments.",
    details: "Healthy coping does not erase every problem, but it helps people respond instead of react. Examples include journaling, walking, breathing, music, art, stretching, problem-solving, and talking with someone trustworthy.",
    points: ["Healthy coping supports safety.", "Small actions can reset the body.", "Different people need different coping tools."]
  },
  {
    title: "Sleep and Recovery",
    icon: "06",
    summary: "Sleep helps the brain reset, organize memories, and regulate mood.",
    details: "Poor sleep can make stress feel bigger and emotions harder to manage. A regular sleep schedule, a calmer bedtime routine, and reducing screens before bed can support mood, attention, and energy.",
    points: ["Sleep affects mood and focus.", "Consistency helps the body clock.", "Rest is a mental health skill."]
  },
  {
    title: "Social Support",
    icon: "07",
    summary: "Trusted people can help reduce isolation and make problems feel more manageable.",
    details: "Support can come from friends, family, classmates, teachers, counselors, doctors, or community resources. Reaching out does not mean someone failed. It means they are using a healthy resource.",
    points: ["Support can come from many places.", "Talking can reduce isolation.", "It is okay to ask for help."]
  },
  {
    title: "Mindfulness and Breathing",
    icon: "08",
    summary: "Mindfulness means paying attention to the present moment with less judgment.",
    details: "Slow breathing, noticing the senses, and focusing on one present action can help calm the nervous system. Mindfulness is not about forcing thoughts away; it is about noticing them and returning attention gently.",
    points: ["Breathing can calm the body.", "Grounding uses the senses.", "Mindfulness takes practice."]
  },
  {
    title: "Self-Talk and Thinking",
    icon: "09",
    summary: "The way people talk to themselves can affect mood, confidence, and stress.",
    details: "Harsh self-talk can increase pressure. Balanced self-talk sounds more realistic and kind, such as 'This is hard, but I can take one step.' Reframing thoughts can support problem-solving.",
    points: ["Self-talk can be practiced.", "Balanced thoughts are more useful than extreme thoughts.", "Kind language supports resilience."]
  },
  {
    title: "When to Seek Help",
    icon: "10",
    summary: "Support is important when emotions interfere with life, relationships, routines, or safety.",
    details: "A person should consider extra support when stress, anxiety, sadness, anger, or mood changes last a long time, feel overwhelming, or affect school, work, sleep, relationships, or safety. Professional help is a responsible option.",
    points: ["Daily-life disruption is a signal.", "Safety concerns need immediate help.", "Professional support can provide next steps."]
  },
  {
    title: "Mental Health Myths",
    icon: "11",
    summary: "Myths and stigma can stop people from getting help.",
    details: "Common myths include 'asking for help is weak' or 'mental health problems are rare.' These ideas are harmful. Mental health challenges are common, and support can help people recover, cope, and grow.",
    points: ["Stigma can silence people.", "Asking for help is strength.", "Mental health challenges are common."]
  },
  {
    title: "Digital Balance",
    icon: "12",
    summary: "Technology can connect people, but too much screen time can affect rest and mood.",
    details: "Digital habits can influence sleep, comparison, focus, and stress. Healthy digital balance might include breaks, bedtime boundaries, muting stressful notifications, and choosing online spaces that feel supportive.",
    points: ["Screens can affect sleep.", "Online comparison can hurt mood.", "Boundaries protect attention and rest."]
  }
];

const questionBank = [
  {
    topic: "Mental Health Awareness",
    scenario: "Maya says mental health only matters when someone has a serious illness.",
    question: "What is the most accurate response?",
    answers: ["Mental health matters every day, just like physical health.", "Mental health only matters during emergencies.", "Mental health is only about feeling happy.", "Mental health should never be discussed."],
    correct: 0,
    tip: "Mental health is part of everyday wellness."
  },
  {
    topic: "Mental Health Awareness",
    scenario: "A student feels embarrassed about talking to a counselor.",
    question: "Which response best reduces stigma?",
    answers: ["Counselors are only for extreme problems.", "Talking to a counselor can be a healthy support choice.", "It is better to hide every feeling.", "Needing support means failure."],
    correct: 1,
    tip: "Support is useful before problems become overwhelming."
  },
  {
    topic: "Stress Basics",
    scenario: "Alex has two exams and feels tense, tired, and worried.",
    question: "Which choice is a healthy first step?",
    answers: ["Stay awake all night and ignore breaks.", "Make a simple study plan and take a breathing break.", "Skip meals to save time.", "Pretend the stress is not happening."],
    correct: 1,
    tip: "Breaking a big task into smaller steps can reduce pressure."
  },
  {
    topic: "Stress Basics",
    scenario: "Priya notices headaches and irritability during a busy week.",
    question: "What might these signs suggest?",
    answers: ["Stress may be affecting her body and mood.", "She should ignore all body signals.", "It means she can never handle school.", "It means rest is useless."],
    correct: 0,
    tip: "Stress often appears through both body and emotions."
  },
  {
    topic: "Anxiety Signals",
    scenario: "Jordan has racing thoughts and a fast heartbeat before a presentation.",
    question: "Which could be a sign of anxiety?",
    answers: ["Racing thoughts and repeated worry.", "Never feeling nervous.", "Having no physical sensations.", "Only feeling hungry."],
    correct: 0,
    tip: "Naming anxiety signs can make them easier to manage."
  },
  {
    topic: "Anxiety Signals",
    scenario: "Chris avoids every class where speaking might be required.",
    question: "Why can avoidance become a problem?",
    answers: ["It can make fear stronger over time.", "It always solves anxiety permanently.", "It improves confidence automatically.", "It has no connection to anxiety."],
    correct: 0,
    tip: "Gentle practice and support can help reduce avoidance."
  },
  {
    topic: "Mood and Emotions",
    scenario: "Sam has felt sad most days for several weeks and is avoiding friends.",
    question: "What is the most supportive action?",
    answers: ["Keep it secret and wait forever.", "Blame yourself for feeling sad.", "Talk to a trusted person or mental health professional.", "Stop all daily routines."],
    correct: 2,
    tip: "Long-lasting mood changes deserve care."
  },
  {
    topic: "Mood and Emotions",
    scenario: "Leah feels angry after a conflict and wants to send a harsh message immediately.",
    question: "What is a healthier response?",
    answers: ["Pause before responding and cool down.", "Send the message instantly.", "Insult the other person online.", "Pretend anger never happens."],
    correct: 0,
    tip: "A pause can protect relationships and reduce regret."
  },
  {
    topic: "Healthy Coping Skills",
    scenario: "Nina feels overwhelmed after a difficult day.",
    question: "Which is a healthy coping skill?",
    answers: ["Write thoughts in a journal.", "Skip sleep on purpose.", "Bottle up every feeling.", "Avoid every responsibility forever."],
    correct: 0,
    tip: "Healthy coping helps someone feel steadier."
  },
  {
    topic: "Healthy Coping Skills",
    scenario: "Omar is upset and wants to calm down before studying.",
    question: "Which activity is most likely to help?",
    answers: ["Take a short walk and drink water.", "Scroll angrily for three hours.", "Stop eating for the day.", "Repeat self-blame statements."],
    correct: 0,
    tip: "Movement, hydration, and a break can support regulation."
  },
  {
    topic: "Sleep and Recovery",
    scenario: "Ravi feels irritable after staying up late for many nights.",
    question: "Which habit may help improve sleep?",
    answers: ["Use the phone all night.", "Drink caffeine right before bed.", "Keep a regular bedtime and wake time.", "Do homework in bed until morning."],
    correct: 2,
    tip: "Consistent routines help the body clock."
  },
  {
    topic: "Sleep and Recovery",
    scenario: "A student studies in bed, watches videos late, and struggles to fall asleep.",
    question: "Which change could support better rest?",
    answers: ["Create a calmer bedtime routine.", "Add louder notifications.", "Drink more caffeine at night.", "Keep the room bright all night."],
    correct: 0,
    tip: "A calmer routine tells the brain it is time to wind down."
  },
  {
    topic: "Social Support",
    scenario: "Leah feels stressed but is unsure who she can talk to.",
    question: "Who might be part of a support system?",
    answers: ["A trusted friend.", "A family member.", "A counselor or teacher.", "All of the above."],
    correct: 3,
    tip: "Support can come from more than one place."
  },
  {
    topic: "Social Support",
    scenario: "Ben wants to support a friend who seems withdrawn.",
    question: "What is a helpful first step?",
    answers: ["Listen without judging and encourage support.", "Make fun of the friend.", "Post about it publicly.", "Tell them to just stop feeling that way."],
    correct: 0,
    tip: "Listening kindly can make it easier for someone to open up."
  },
  {
    topic: "Mindfulness and Breathing",
    scenario: "Chris feels tense before a meeting and tries slow breathing.",
    question: "What is one purpose of deep breathing?",
    answers: ["To calm the body.", "To replace sleep completely.", "To avoid every responsibility.", "To increase panic."],
    correct: 0,
    tip: "Slow exhaling can help the nervous system settle."
  },
  {
    topic: "Mindfulness and Breathing",
    scenario: "A person names five things they can see and four things they can feel.",
    question: "What skill are they practicing?",
    answers: ["Grounding.", "Avoidance.", "Rumination.", "Skipping rest."],
    correct: 0,
    tip: "Grounding uses the senses to return attention to the present."
  },
  {
    topic: "Self-Talk and Thinking",
    scenario: "Dina thinks, 'I made one mistake, so I ruin everything.'",
    question: "Which replacement thought is more balanced?",
    answers: ["One mistake does not define me; I can learn from it.", "I am terrible at everything.", "I should never try again.", "Everyone must be judging me."],
    correct: 0,
    tip: "Balanced self-talk is realistic and kinder."
  },
  {
    topic: "Self-Talk and Thinking",
    scenario: "Malik is nervous about a quiz and says, 'I can take one question at a time.'",
    question: "What is this an example of?",
    answers: ["Supportive self-talk.", "Catastrophizing.", "Avoiding the task.", "Ignoring feelings."],
    correct: 0,
    tip: "Supportive self-talk can lower pressure and improve focus."
  },
  {
    topic: "When to Seek Help",
    scenario: "Taylor's worry makes it hard to sleep, study, and spend time with friends.",
    question: "When should someone consider getting support?",
    answers: ["When feelings affect daily life or safety.", "Only after many years.", "Never.", "Only if someone else forces them."],
    correct: 0,
    tip: "Daily-life disruption is a good reason to seek support."
  },
  {
    topic: "When to Seek Help",
    scenario: "Someone feels unsafe and may hurt themselves.",
    question: "What should happen next?",
    answers: ["Seek immediate help from emergency services or a trusted adult/professional.", "Keep it secret.", "Wait several weeks.", "Handle it alone no matter what."],
    correct: 0,
    tip: "Safety concerns need immediate support."
  },
  {
    topic: "Mental Health Myths",
    scenario: "A classmate says, 'Only weak people ask for mental health help.'",
    question: "Is that statement true or false?",
    answers: ["True.", "False.", "Only true for adults.", "Only true at school."],
    correct: 1,
    tip: "Asking for help is a strong and responsible choice."
  },
  {
    topic: "Mental Health Myths",
    scenario: "Someone says mental health challenges are rare and should be hidden.",
    question: "What is the best response?",
    answers: ["Mental health challenges are common, and support can help.", "They should always be hidden.", "No one ever recovers.", "Talking never helps anyone."],
    correct: 0,
    tip: "Reducing stigma helps people seek care sooner."
  },
  {
    topic: "Digital Balance",
    scenario: "A student scrolls social media until 2 a.m. and wakes up tired.",
    question: "Which digital habit could help?",
    answers: ["Set a screen break before bedtime.", "Turn on every notification.", "Compare yourself to everyone online.", "Use brighter screens in bed."],
    correct: 0,
    tip: "Bedtime boundaries can support sleep."
  },
  {
    topic: "Digital Balance",
    scenario: "Tara feels worse after comparing her life to perfect-looking posts.",
    question: "What is a healthy digital choice?",
    answers: ["Take a break or unfollow accounts that harm mood.", "Keep viewing upsetting content nonstop.", "Assume every post shows real life perfectly.", "Stop all offline friendships."],
    correct: 0,
    tip: "Online boundaries can protect mood."
  },
  {
    topic: "Empathy",
    scenario: "A friend says, 'I have been really overwhelmed lately.'",
    question: "Which reply shows empathy?",
    answers: ["That sounds hard. I am here to listen.", "Everyone has problems, get over it.", "You are being dramatic.", "I do not care."],
    correct: 0,
    tip: "Empathy means listening and responding with care."
  },
  {
    topic: "Problem Solving",
    scenario: "A project feels too large and a student freezes.",
    question: "Which strategy can help?",
    answers: ["Break the project into one small next step.", "Decide it is impossible immediately.", "Avoid it until the deadline passes.", "Refuse all help."],
    correct: 0,
    tip: "Small next steps can reduce overwhelm."
  },
  {
    topic: "Boundaries",
    scenario: "A person is exhausted but keeps saying yes to every request.",
    question: "What could support mental well-being?",
    answers: ["Set a respectful boundary when possible.", "Ignore all personal limits.", "Never rest.", "Feel guilty for needing time."],
    correct: 0,
    tip: "Healthy boundaries protect energy and relationships."
  },
  {
    topic: "Physical Wellness",
    scenario: "A student notices mood dips when skipping meals and water.",
    question: "Which habit may support mood?",
    answers: ["Eat regular meals and stay hydrated.", "Skip food to save time.", "Drink only caffeine.", "Ignore body needs."],
    correct: 0,
    tip: "Basic body care supports mental health."
  },
  {
    topic: "Focus and Breaks",
    scenario: "Kai studies for hours without stopping and becomes frustrated.",
    question: "What might help?",
    answers: ["Use short planned breaks.", "Never take breaks.", "Study while exhausted.", "Keep pushing until panic rises."],
    correct: 0,
    tip: "Breaks can improve focus and reduce frustration."
  },
  {
    topic: "Gratitude and Strengths",
    scenario: "A student wants to build a positive reflection habit.",
    question: "Which action fits?",
    answers: ["Write one thing that went okay today.", "List only failures.", "Compare with everyone else.", "Ignore every positive moment."],
    correct: 0,
    tip: "Noticing small positives can support balanced thinking."
  }
];

const lessonGrid = document.querySelector("#lessonGrid");
const lessonCount = document.querySelector("#lessonCount");
const lessonTitle = document.querySelector("#lessonTitle");
const lessonText = document.querySelector("#lessonText");
const scenarioText = document.querySelector("#scenarioText");
const questionText = document.querySelector("#questionText");
const answerGrid = document.querySelector("#answerGrid");
const feedbackBox = document.querySelector("#feedbackBox");
const feedbackHeading = document.querySelector("#feedbackHeading");
const feedbackText = document.querySelector("#feedbackText");
const progressFill = document.querySelector("#progressFill");
const scorePill = document.querySelector("#scorePill");
const lessonIcon = document.querySelector("#lessonIcon");
const nextBtn = document.querySelector("#nextBtn");
const restartBtn = document.querySelector("#restartBtn");
const startQuizBtn = document.querySelector("#startQuizBtn");
const results = document.querySelector("#results");
const quiz = document.querySelector("#quiz");
const resultBadge = document.querySelector("#resultBadge");
const resultMessage = document.querySelector("#resultMessage");
const resultScore = document.querySelector("#resultScore");
const playAgainBtn = document.querySelector("#playAgainBtn");

const QUIZ_LENGTH = 10;
let quizQuestions = [];
let currentQuestion = 0;
let score = 0;
let answered = false;

function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

function buildLessonOverview() {
  lessonGrid.innerHTML = learningCards.map((card) => `
    <article class="overview-card">
      <span class="overview-number">${card.icon}</span>
      <h3>${card.title}</h3>
      <p class="card-summary">${card.summary}</p>
      <p>${card.details}</p>
      <ul>
        ${card.points.map((point) => `<li>${point}</li>`).join("")}
      </ul>
    </article>
  `).join("");
}

function startNewQuiz() {
  quizQuestions = shuffle(questionBank).slice(0, QUIZ_LENGTH);
  currentQuestion = 0;
  score = 0;
  results.classList.add("hidden");
  quiz.classList.remove("hidden");
  renderQuestion();
}

function renderQuestion() {
  const item = quizQuestions[currentQuestion];
  answered = false;

  lessonCount.textContent = `Random Question ${currentQuestion + 1} of ${QUIZ_LENGTH}`;
  lessonTitle.textContent = item.topic;
  lessonText.textContent = getTopicDetails(item.topic);
  scenarioText.textContent = item.scenario;
  questionText.textContent = item.question;
  lessonIcon.textContent = String(currentQuestion + 1).padStart(2, "0");
  scorePill.textContent = `Score: ${score}`;
  progressFill.style.width = `${((currentQuestion + 1) / QUIZ_LENGTH) * 100}%`;
  feedbackBox.classList.add("hidden");
  nextBtn.disabled = true;
  nextBtn.textContent = currentQuestion === QUIZ_LENGTH - 1 ? "See Results" : "Next Question";

  answerGrid.innerHTML = "";
  item.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.type = "button";
    button.textContent = answer;
    button.addEventListener("click", () => chooseAnswer(index));
    answerGrid.appendChild(button);
  });
}

function getTopicDetails(topic) {
  const matchingCard = learningCards.find((card) => card.title === topic);
  return matchingCard ? matchingCard.details : "Read the scenario carefully and choose the most supportive, safe, and healthy response.";
}

function chooseAnswer(selectedIndex) {
  if (answered) {
    return;
  }

  answered = true;
  const item = quizQuestions[currentQuestion];
  const buttons = answerGrid.querySelectorAll(".answer-button");
  const isCorrect = selectedIndex === item.correct;

  if (isCorrect) {
    score += 1;
    feedbackHeading.textContent = "Great choice";
    feedbackText.textContent = item.tip;
  } else {
    feedbackHeading.textContent = "Helpful review";
    feedbackText.textContent = `That is a common misunderstanding. A healthier answer is: "${item.answers[item.correct]}" ${item.tip}`;
  }

  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === item.correct) {
      button.classList.add("correct");
    } else if (index === selectedIndex) {
      button.classList.add("needs-review");
    }
  });

  scorePill.textContent = `Score: ${score}`;
  feedbackBox.classList.remove("hidden");
  nextBtn.disabled = false;
}

function showResults() {
  quiz.classList.add("hidden");
  results.classList.remove("hidden");

  let badge = "Self-Care Starter";
  let message = "You completed 10 random questions. Review the lesson cards and try again for a new question mix.";

  if (score >= 9) {
    badge = "Wellness Champion";
    message = "Excellent work. You showed strong awareness of supportive mental health choices.";
  } else if (score >= 7) {
    badge = "Mindful Learner";
    message = "Nice progress. You understand many healthy strategies and can keep building from here.";
  } else if (score >= 5) {
    badge = "Support Seeker";
    message = "Good effort. The review tips can help you recognize more supportive choices next time.";
  }

  resultBadge.textContent = badge;
  resultMessage.textContent = message;
  resultScore.textContent = `${score} / ${QUIZ_LENGTH}`;
  results.scrollIntoView({ behavior: "smooth", block: "start" });
}

function nextQuestion() {
  if (currentQuestion === QUIZ_LENGTH - 1) {
    showResults();
    return;
  }

  currentQuestion += 1;
  renderQuestion();
  quiz.scrollIntoView({ behavior: "smooth", block: "start" });
}

buildLessonOverview();
startNewQuiz();

nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startNewQuiz);
playAgainBtn.addEventListener("click", startNewQuiz);
startQuizBtn.addEventListener("click", () => {
  startNewQuiz();
  quiz.scrollIntoView({ behavior: "smooth", block: "start" });
});
