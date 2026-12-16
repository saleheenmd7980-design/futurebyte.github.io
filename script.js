const lessons = {
  ai: {
    name: "Artificial Intelligence",
    chapters: [
      {
        title: "Chapter 1: Introduction to AI",
        content: "Artificial Intelligence (AI) is a branch of computer science that develops machines capable of performing tasks that normally require human intelligence.",
        points: ["AI can recognize patterns.", "AI can understand language.", "AI can solve certain problems.", "AI can learn from data."],
        example: "Voice assistants, translation tools and recommendation systems use AI.",
        summary: "AI helps computers perform intelligent tasks."
      },
      {
        title: "Chapter 2: Types of AI",
        content: "AI can be classified according to its capabilities. Most AI systems today are designed for specific tasks.",
        points: ["Narrow AI performs specific tasks.", "General AI would perform a wide range of intellectual tasks like a human.", "Super AI is a theoretical concept involving intelligence beyond humans."],
        example: "A chess-playing program is an example of Narrow AI.",
        summary: "Narrow AI exists today. General AI and Super AI remain theoretical."
      },
      {
        title: "Chapter 3: Machine Learning",
        content: "Machine Learning is a part of AI that allows computers to identify patterns in data and improve their performance on tasks.",
        points: ["Supervised learning uses labelled examples.", "Unsupervised learning finds patterns in unlabelled data.", "Reinforcement learning learns through rewards and feedback."],
        example: "An email filter can learn to identify spam messages.",
        summary: "Machine Learning helps systems learn patterns from data."
      },
      {
        title: "Chapter 4: Applications of AI",
        content: "AI is used in many fields to support people and improve services.",
        points: ["Healthcare: assisting with medical image analysis.", "Education: supporting personalized learning.", "Transport: helping with route planning.", "Agriculture: monitoring crops.", "Business: answering customer questions."],
        example: "A navigation app can use AI to estimate traffic and suggest routes.",
        summary: "AI supports many industries and everyday activities."
      },
      {
        title: "Chapter 5: Advantages and Limitations",
        content: "AI offers useful capabilities, but it also has limitations that people must understand.",
        points: ["AI can process large amounts of data.", "AI can automate repetitive tasks.", "AI can make mistakes or reflect biased data.", "AI systems may raise privacy concerns.", "Human supervision is important."],
        example: "A human teacher can use AI learning tools but still guide students personally.",
        summary: "Responsible AI use requires accuracy checks, privacy and human oversight."
      }
    ]
  },

  cyber: {
    name: "Cybersecurity",
    chapters: [
      {
        title: "Chapter 1: Introduction to Cybersecurity",
        content: "Cybersecurity is the practice of protecting computers, networks, accounts and digital information from unauthorized access or damage.",
        points: ["Protects personal information.", "Helps keep devices secure.", "Protects networks and online services.", "Supports safe internet use."],
        example: "Using strong passwords helps protect online accounts.",
        summary: "Cybersecurity helps protect our digital world."
      },
      {
        title: "Chapter 2: Common Cyber Threats",
        content: "Cyber threats are activities that can put devices, accounts or information at risk.",
        points: ["Phishing: deceptive messages designed to steal information.", "Malware: harmful software.", "Ransomware: malware that blocks access to data until demands are met.", "Identity theft: misuse of someone's personal information."],
        example: "A fake message pretending to come from a bank may be a phishing attempt.",
        summary: "Recognizing common threats is an important safety skill."
      },
      {
        title: "Chapter 3: Password Safety",
        content: "Passwords help verify a user's identity and protect private accounts.",
        points: ["Use long and unique passwords.", "Avoid sharing passwords.", "Use a password manager when appropriate.", "Enable multi-factor authentication.", "Never reuse an important password."],
        example: "A password manager can help create and store unique passwords.",
        summary: "Strong passwords and multi-factor authentication improve account security."
      },
      {
        title: "Chapter 4: Internet Safety",
        content: "Internet safety means making careful decisions while using websites, apps and online services.",
        points: ["Check website addresses carefully.", "Avoid sharing private information publicly.", "Be careful with unknown links and attachments.", "Keep apps and devices updated.", "Tell a trusted adult about suspicious online activity."],
        example: "Check a website's address before entering personal information.",
        summary: "Careful online habits help reduce digital risks."
      },
      {
        title: "Chapter 5: Data Privacy",
        content: "Data privacy concerns how personal information is collected, used, stored and shared.",
        points: ["Review app permissions.", "Share only necessary information.", "Use privacy settings.", "Understand website privacy policies.", "Protect personal photos and documents."],
        example: "A weather app may need location access, but a simple calculator usually does not.",
        summary: "Protecting personal data is an important part of cybersecurity."
      }
    ]
  },

  general: {
    name: "General Knowledge",
    chapters: [
      {
        title: "Chapter 1: Solar System",
        content: "The Solar System consists of the Sun and the objects that orbit it, including eight planets, moons, asteroids and comets.",
        points: ["The Sun is a star.", "There are eight recognized planets.", "Earth is the third planet from the Sun.", "Jupiter is the largest planet.", "Saturn is famous for its rings."],
        example: "Earth takes approximately one year to complete an orbit around the Sun.",
        summary: "The Solar System is a collection of objects held together by the Sun's gravity."
      },
      {
        title: "Chapter 2: Geography",
        content: "Geography is the study of Earth's places, environments and the relationships between people and their surroundings.",
        points: ["Earth has seven continents.", "The Pacific is the largest ocean.", "Mount Everest is the highest mountain above sea level.", "The Equator divides Earth into Northern and Southern Hemispheres."],
        example: "The Himalayas are a major mountain range in Asia.",
        summary: "Geography helps us understand Earth's physical and human features."
      },
      {
        title: "Chapter 3: Science",
        content: "Science is the systematic study of the natural world through observation, experiments and evidence.",
        points: ["Physics studies matter, energy and forces.", "Chemistry studies substances and their changes.", "Biology studies living organisms.", "Scientific ideas are tested using evidence."],
        example: "Plants use sunlight during photosynthesis to make food.",
        summary: "Science helps explain how the natural world works."
      },
      {
        title: "Chapter 4: History",
        content: "History is the study of past events and human societies using evidence and historical sources.",
        points: ["Ancient civilizations developed in different regions.", "The Indus Valley Civilization flourished in South Asia.", "Historical sources include documents, objects and monuments.", "Timelines help organize historical events."],
        example: "The ancient city of Mohenjo-daro is associated with the Indus Valley Civilization.",
        summary: "History helps us understand how societies changed over time."
      },
      {
        title: "Chapter 5: Environment",
        content: "The environment includes living organisms and the physical surroundings in which they exist.",
        points: ["Forests support biodiversity.", "Clean water is essential for life.", "Pollution can harm ecosystems.", "Climate change affects natural systems.", "Conservation helps protect natural resources."],
        example: "Planting native trees can support local wildlife.",
        summary: "Protecting the environment helps maintain healthy ecosystems."
      }
    ]
  }
};

const quizzes = {
  ai: [
    ["What does AI stand for?", ["Automatic Internet", "Artificial Intelligence", "Advanced Information", "Applied Internet"], 1],
    ["Which is an example of AI?", ["Wooden chair", "Voice assistant", "Paper notebook", "Water bottle"], 1],
    ["What is Machine Learning?", ["A type of computer hardware", "A part of AI", "A web browser", "A battery"], 1],
    ["Which learning uses labelled data?", ["Supervised learning", "Unsupervised learning", "Random learning", "Manual learning"], 0],
    ["Which AI type is commonly used today?", ["Super AI", "Narrow AI", "Human AI", "Universal AI"], 1],
    ["Which is an AI application?", ["Language translation", "A wooden table", "A pencil", "A notebook"], 0],
    ["What does AI learn from?", ["Only electricity", "Data", "Paper", "Water"], 1],
    ["Which field can use AI?", ["Healthcare", "Education", "Agriculture", "All of these"], 3],
    ["What is reinforcement learning based on?", ["Rewards and feedback", "Only books", "Screen size", "File names"], 0],
    ["Which is a possible limitation of AI?", ["It never makes mistakes", "It may reflect biased data", "It needs no data", "It understands everything"], 1],
    ["What is the full form of ML?", ["Machine Learning", "Modern Language", "Memory Link", "Machine Logic"], 0],
    ["Which system may recommend videos using AI?", ["A recommendation system", "A ruler", "A desk", "A lamp"], 0],
    ["Is General AI widely available today?", ["Yes, everywhere", "No, it remains theoretical", "It is a type of keyboard", "It is a website"], 1],
    ["Why is human supervision important in AI?", ["To check results and decisions", "To remove all computers", "To stop learning", "To reduce electricity"], 0],
    ["Which is responsible AI practice?", ["Ignoring privacy", "Checking accuracy and fairness", "Sharing all data publicly", "Trusting every output"], 1]
  ],

  general: [
    ["How many planets are in our Solar System?", ["Seven", "Eight", "Nine", "Ten"], 1],
    ["Which is the largest planet?", ["Earth", "Mars", "Jupiter", "Venus"], 2],
    ["Which star is closest to Earth?", ["Sirius", "The Sun", "Polaris", "Vega"], 1],
    ["Which is the largest ocean?", ["Atlantic", "Indian", "Arctic", "Pacific"], 3],
    ["How many continents are there?", ["Five", "Six", "Seven", "Eight"], 2],
    ["Which planet is known as the Red Planet?", ["Mars", "Venus", "Saturn", "Neptune"], 0],
    ["What does biology study?", ["Stars", "Living organisms", "Rocks only", "Weather only"], 1],
    ["Which gas do plants absorb during photosynthesis?", ["Oxygen", "Carbon dioxide", "Helium", "Hydrogen"], 1],
    ["What is the highest mountain above sea level?", ["K2", "Mount Everest", "Kilimanjaro", "Denali"], 1],
    ["Which civilization is associated with Mohenjo-daro?", ["Roman", "Indus Valley", "Greek", "Maya"], 1],
    ["Which science studies matter and energy?", ["Physics", "Biology", "History", "Geography"], 0],
    ["What divides Earth into Northern and Southern Hemispheres?", ["Prime Meridian", "Equator", "Tropic of Cancer", "Date Line"], 1],
    ["What is the process by which plants make food using sunlight?", ["Digestion", "Photosynthesis", "Evaporation", "Respiration"], 1],
    ["What is biodiversity?", ["Variety of life", "A type of rock", "A weather event", "A planet"], 0],
    ["Which action helps conserve the environment?", ["Wasting water", "Planting native trees", "Littering", "Destroying forests"], 1]
  ]
};

let currentSubject = "ai";

const notesContent = document.getElementById("notes-content");
const chapterSelect = document.getElementById("chapterSelect");
const subjectSearch = document.getElementById("subjectSearch");

function openSubject(subject) {
  if (!lessons[subject]) return;

  currentSubject = subject;
  subjectSearch.value = "";
  chapterSelect.innerHTML = '<option value="">Select a chapter</option>';

  lessons[subject].chapters.forEach((chapter, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = chapter.title;
    chapterSelect.appendChild(option);
  });

  renderSubjectOverview();
  document.getElementById("study").scrollIntoView({ behavior: "smooth" });
}

function renderSubjectOverview() {
  const subject = lessons[currentSubject];

  let html = `
    <div class="chapter">
      <h3>${subject.name}</h3>
      <p>Select any chapter from the dropdown to read detailed notes.</p>
      <ul>
        ${subject.chapters.map((chapter, index) =>
          `<li>${chapter.title}</li>`
        ).join("")}
      </ul>
    </div>
  `;

  if (quizzes[currentSubject]) {
    html += quizHTML(currentSubject);
  }

  notesContent.innerHTML = html;
}

function renderChapter(index) {
  const chapter = lessons[currentSubject].chapters[index];
  if (!chapter) return;

  let html = `
    <div class="chapter">
      <h3>${chapter.title}</h3>
      <p>${chapter.content}</p>

      <h4>Important Points</h4>
      <ul>${chapter.points.map(point => `<li>${point}</li>`).join("")}</ul>

      <div class="example">
        <strong>Example:</strong> ${chapter.example}
      </div>

      <div class="summary">
        <strong>Chapter Summary:</strong> ${chapter.summary}
      </div>
    </div>
  `;

  if (quizzes[currentSubject]) {
    html += quizHTML(currentSubject);
  }

  notesContent.innerHTML = html;
}

function quizHTML(subject) {
  const questions = quizzes[subject];

  return `
    <div class="quiz-box">
      <h3>${lessons[subject].name} Quiz</h3>
      <p>Answer all 15 multiple-choice questions.</p>

      <form id="quizForm">
        ${questions.map((question, index) => `
          <div class="quiz-question">
            <p>${index + 1}. ${question[0]}</p>
            ${question[1].map((option, optionIndex) => `
              <label>
                <input type="radio" name="q${index}" value="${optionIndex}">
                ${option}
              </label>
            `).join("")}
          </div>
        `).join("")}

        <button type="submit">Submit Quiz</button>
      </form>

      <div id="quizResult" class="quiz-result"></div>
    </div>
  `;
}

notesContent.addEventListener("submit", function(event) {
  if (event.target.id !== "quizForm") return;

  event.preventDefault();

  const questions = quizzes[currentSubject];
  let score = 0;
  let unanswered = 0;

  questions.forEach((question, index) => {
    const selected = document.querySelector(
      `input[name="q${index}"]:checked`
    );

    if (!selected) {
      unanswered++;
    } else if (Number(selected.value) === question[2]) {
      score++;
    }
  });

  const result = document.getElementById("quizResult");

  if (unanswered > 0) {
    result.textContent = `Please answer all questions. ${unanswered} unanswered.`;
    return;
  }

  result.textContent = `Your Score: ${score} / 15`;
});

chapterSelect.addEventListener("change", function() {
  if (this.value !== "") {
    renderChapter(Number(this.value));
  } else {
    renderSubjectOverview();
  }
});

subjectSearch.addEventListener("input", function() {
  const searchText = this.value.toLowerCase();

  const matches = lessons[currentSubject].chapters
    .map((chapter, index) => ({ chapter, index }))
    .filter(item =>
      item.chapter.title.toLowerCase().includes(searchText) ||
      item.chapter.content.toLowerCase().includes(searchText)
    );

  if (!searchText) {
    renderSubjectOverview();
    return;
  }

  notesContent.innerHTML = matches.length
    ? matches.map(item => `
        <div class="chapter">
          <h3>${item.chapter.title}</h3>
          <p>${item.chapter.content}</p>
          <button onclick="selectChapter(${item.index})">Read Chapter</button>
        </div>
      `).join("")
    : '<p class="empty-message">No matching chapters found.</p>';
});

function selectChapter(index) {
  chapterSelect.value = index;
  renderChapter(index);
}

openSubject("ai");