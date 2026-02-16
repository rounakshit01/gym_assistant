const intentsData = [
    {
      "tag": "greeting",
      "patterns": ["hi", "hey", "hello", "morning", "evening", "anybody", "help", "greet"],
      "responses": ["Hello! Welcome to our gym.", "Hi there, how can I assist you with your training?", "Hey! Ready for a great workout?"]
    },
    {
      "tag": "goodbye",
      "patterns": ["bye", "leave", "exit", "later", "goodbye"],
      "responses": ["Goodbye! Have a great workout!", "Take care! See you next time.", "Bye! Keep up the good work!"]
    },
    {
      "tag": "thanks",
      "patterns": ["thanks", "thank you", "ty", "appreciate", "helpful"],
      "responses": ["You are welcome! Keep pushing towards your goals!", "Happy to help! Let us keep going!", "No problem! Stay motivated!"]
    },
    {
      "tag": "food_recommendations",
      "patterns": ["diet", "food", "eat", "weight gain", "weight loss", "muscle gain", "lean body", "nutrition"],
      "responses": [
        "For weight gain, try nuts, bananas, and oats. For loss, focus on veggies and lean protein like paneer or eggs. For muscle, prioritize protein like chicken, dal, and Greek yogurt."
      ]
    },
    {
      "tag": "fruit_recommendations",
      "patterns": ["fruit", "fruits", "healthy fruit", "energy fruit"],
      "responses": [
        "Bananas and apples are great for energy. Watermelon and papaya are perfect for weight loss and hydration."
      ]
    },
    {
      "tag": "ideal_weight",
      "patterns": ["weight", "ideal weight", "how much weight", "bmi", "height weight"],
      "responses": [
        "Generally: For males, height (cm) - 100. For females, height (cm) - 105. Keep a +/- 5kg range for health!"
      ]
    },
    {
      "tag": "classes",
      "patterns": ["class", "classes", "yoga", "hiit", "zumba", "group", "workout"],
      "responses": ["We offer Yoga, HIIT, Strength Training, and Zumba classes."]
    },
    {
      "tag": "membership",
      "patterns": ["membership", "fees", "cost", "price", "join", "monthly", "yearly"],
      "responses": ["Monthly: 1200, Quarterly: 3000, Yearly: 10000. Contact the front desk to join!"]
    },
    {
      "tag": "trainers",
      "patterns": ["trainer", "coach", "personal trainer", "pt", "training"],
      "responses": ["Yes, we have certified personal trainers to help you with workout and diet plans."]
    },
    {
      "tag": "equipment",
      "patterns": ["equipment", "machine", "weights", "dumbbells", "squat rack", "treadmill"],
      "responses": ["We have a full range of free weights, squat racks, treadmills, and ellipticals."]
    },
    {
      "tag": "payment_methods",
      "patterns": ["pay", "payment", "upi", "card", "cash", "gpay"],
      "responses": ["We accept Cash, Credit/Debit cards, and all UPI payments."]
    },
    {
      "tag": "session_times",
      "patterns": ["session", "time", "timing", "schedule", "when"],
      "responses": ["Morning: 6 AM - 10 AM. Evening: 5 PM - 9 PM. Night: 8 PM - 10 PM."]
    },
    {
      "tag": "opening_hours",
      "patterns": ["open", "hours", "sunday", "weekend", "closing"],
      "responses": ["Mon-Sat: 6 AM - 10 PM. Sunday: 8 AM - 4 PM."]
    },
    {
      "tag": "funny",
      "patterns": ["joke", "funny", "laugh", "humor"],
      "responses": ["Why did the bodybuilder go to the dentist? Because he wanted to get his 'caps' done!"]
    }
];

window.onload = () => {
    addMessage("Hello! Gym Assistant here. Type 'fees', 'diet', or 'timing' to start.", "bot");
};

function sendMessage() {
    const inputField = document.getElementById("user-input");
    const text = inputField.value.trim();
    if (!text) return;

    addMessage(text, "user");
    inputField.value = "";

    setTimeout(() => {
        const reply = getResponse(text);
        addMessage(reply, "bot");
    }, 400);
}

function getResponse(userInput) {
    const input = userInput.toLowerCase();

    // Check each intent
    for (let intent of intentsData) {
        // Check each pattern (keyword)
        for (let pattern of intent.patterns) {
            // If the user's message contains the keyword, return the response
            if (input.includes(pattern.toLowerCase())) {
                const responses = intent.responses;
                return responses[Math.floor(Math.random() * responses.length)];
            }
        }
    }
    return "Not sure about that. Try: 'timing', 'membership', or 'diet'.";
}

function addMessage(text, sender) {
    const chatBox = document.getElementById("chat-box");
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("message", sender);
    msgDiv.innerText = text;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

document.getElementById("user-input").addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
});