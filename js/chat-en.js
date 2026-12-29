// Respuestas del Tutor en inglés. Mismo formato que TEMAS en js/chat.js; las páginas se nombran igual que en español.
{
  const WA = ["Message us on WhatsApp", "wa"], ASK = ["Go to Contact", "solicitud"], PROMISES = [["See our commitments", "confianza"]];
  window.CHAT_EN = {
    temas: [
      ["saludo", "hello|hi|hey|good morning|good afternoon|good evening", "Hi! 👋 Ask me about our services, the price, how we work or what to send.", []],
      ["gracias", "thanks|thank you|great|perfect|bye", "You're welcome! 🙌 When you want to start, request your tutoring in Contact.", [ASK]],
      ["servicios", "service|services|what do you do|what do you offer|help|help me|need help", "📚 We tutor homework, lab work, exams, theses, research papers and essays. Which one is yours?", [["See the services", "servicios"]]],
      ["nosotros", "who are you|about you|about us|company|what is tutorias universitarias|other countries|which countries|my country|abroad|international|worldwide", "👥 We are a Dominican online tutoring company and we work with university students worldwide. We help you understand what is blocking you and keep going on your own.", [["Learn more", "nosotros"]]],
      ["precio", "price|prices|pricing|how much|cost|costs|rate|rates|fee|fees|quote|cheap|expensive|hourly", "💵 The price depends on the service, the subject and the date. We tell you on WhatsApp before we start, and you decide whether to go ahead.", [["Request my quote", "solicitud"]]],
      ["pago", "pay|payment|payments|how do i pay|credit card|paypal|transfer|deposit|refund", "💳 The payment method is agreed on WhatsApp along with the price. Nothing is paid on this website.", [WA]],
      ["proceso", "how do you work|how does it work|process|method|steps|session|sessions|lesson|lessons|class", "🧭 There are four steps: you tell us, we agree on price and time, we work together and we review before your date.", [["See how it works", "metodologia"]]],
      ["pedir", "how do i ask|request|start|get started|book|booking|schedule|sign up|appointment", "✍️ In Contact you choose the service, select what you need and get a message ready to send us on WhatsApp.", [ASK]],
      ["enviar", "what should i send|what do i send|what do you need|send|attach|documents|files|photos|bring|requirements", "📎 Send the instructions, the date and what you have already done. Each service has its own list. Files are attached in WhatsApp.", [["See the services", "servicios"]]],
      ["fecha", "how long|how far in advance|in advance|urgent|tomorrow|today|fast|deadline|due|days before", "⏰ The earlier you write, the more time there is to practice. If your date is close, message us and we will tell you how much can be covered.", [WA]],
      ["horario", "hours|time|times|time zone|weekend|sunday|saturday|available|availability|online|in person|zoom|meet|location|where are you|address", "🗓️ Tutoring is online. We agree on the time and how to meet on WhatsApp, depending on your case and your country.", [WA]],
      ["compromiso", "do my homework|do my assignment|do my essay|do my exam|do my work|write my essay|write my paper|write my thesis|take my exam|take my test|do it for me|write it for me|buy|finished work|during the exam|during my exam|cheat|copy|plagiarism|turnitin", "🤝 You do the work and we support you: we explain, review what you write and prepare you before the exam. We don't hand over finished work or help during a test.", PROMISES],
      ["nota", "guarantee|guaranteed|pass|pass the class|good grade|grade|grades", "📈 We don't promise a grade, because it depends on you and your institution. We do help you arrive better prepared.", PROMISES],
      ["datos", "confidential|confidentiality|privacy|private|my data|safe|secure|anonymous", "🔒 Your files are used only for your tutoring and are not shared with other students. What you type in this chat is not sent to anyone.", PROMISES],
      ["tareas", "homework|assignment|assignments|questionnaire|forum|exercise|exercises|problem set", "📝 We explain the assignment, you solve it and we review your procedure together.", [["Homework tutor", "servicio-tareas"]]],
      ["practicas", "lab|lab report|laboratory|practical|report|code", "🧪 We review the method, the calculations, the tables and your report with you.", [["Lab work tutor", "servicio-practicas"]]],
      ["examenes", "exam|exams|midterm|midterms|final|finals|test|quiz|mock exam|study", "🎯 We prepare your exam before the date, with review, a study plan and mock exams.", [["Exam prep tutor", "servicio-examenes"]]],
      ["tesis", "thesis|dissertation|proposal|literature review|committee|defense|advisor", "🎓 You research and write. We guide you in every chapter and rehearse the defense.", [["Thesis tutor", "servicio-tesis"], ["Guide to plan a thesis", "guia-como-plantear-una-tesis"]]],
      ["monograficos", "research paper|term paper|final project|capstone|project|business plan|case study", "📘 We help you narrow down the topic, build the outline and organize your progress.", [["Research paper tutor", "servicio-monograficos"], ["Guide to write a research paper", "guia-como-hacer-un-monografico"]]],
      ["ensayos", "essay|essays|article|writing|apa|ieee|vancouver|citation|citations|references|bibliography", "🖋️ We comment on your argument and your writing, and correct the citations and format with you.", [["Essay and APA tutor", "servicio-ensayos"], ["APA 7 guide", "guia-normas-apa-7"]]],
      ["materias", "subject|subjects|course|courses|which subjects|major|majors", "📖 We cover science, technology, humanities, business and law. Type the name of your subject and I will tell you.", [["See the subjects", "servicios#materias"]]],
      ["guias", "guide|guides|free|learn on my own", "📗 There are three free guides: APA 7 style, how to write a research paper and how to plan a thesis.", [["See the guides", "guias"]]],
      ["correo", "email|mail|gmail", "✉️ Our email is soporte.tutoriasuniversitarias@gmail.com.", [["Write an email", "mailto:soporte.tutoriasuniversitarias@gmail.com"]]],
      ["instagram", "instagram|social media|social networks", "📸 We are on Instagram as @tutorias_universitarias.", [["Open Instagram", "https://www.instagram.com/tutorias_universitarias"]]],
      ["persona", "person|human|talk to someone|real tutor|are you a robot|robot|bot|artificial intelligence|phone|number|whatsapp|contact", "🙋 I am an automatic assistant. To talk to a person, message us on WhatsApp.", [WA]]
    ],
    asignaturas: ["Math", "Calculus", "Statistics", "Physics", "Chemistry", "Biology", "Natural Sciences", "Programming", "Databases", "Engineering", "Spanish Language", "History", "English", "Psychology", "Education", "Law", "Business", "Accounting", "Marketing", "Economics"],
    rapidas: ["What services do you offer?", "How much does it cost?", "How do you work?", "What should I send?", "Talk to a person"]
  };
}
