import type { ProjectPageData } from "./types";

const page: ProjectPageData = {
  id: "eduai",
  title: "EduAI",
  dates: "December 2025",
  affiliation: "Team of four, school AI hackathon",
  intro: [
    "EduAI is a web app for teachers. Four of us made it at a school AI hackathon, and my role on the team was developer. It suggests grades against a rubric and writes lesson plans, and it has a chat for questions about teaching.",
    "The problem we chose was the time teachers spend grading and then planning lessons. We wanted software to do a first pass, with the teacher still making the final call.",
  ],
  note: "The screenshots are from the app's own code, run again in December 2026 with sample text typed in. No AI replies appear because it was run without any service keys. The online copy is not up at the moment.",
  banner: [
    { src: "banner-assignment.png", alt: "EduAI assignment creator with a sample photosynthesis assignment and three rubric lines filled in" },
    { src: "banner-grading.png", alt: "EduAI grading screen with a sample student answer and the rubric loaded, before grading" },
    { src: "banner-lessons.png", alt: "EduAI lesson plan form with topic, subject and grade level filled in" },
    { src: "banner-assistant.png", alt: "EduAI chat screen showing its greeting and buttons for common requests" },
  ],
  sections: [
    {
      title: "What we planned",
      body: [
        "Our slides described a teacher uploading an assignment, the system reading each student's answer and scoring it against the rubric, and then suggesting what to teach next. We also listed a chatbot, class dashboards and a link to Schoology.",
        "We wrote down some rules as well. A person has to review grades, and the AI never gives a final grade on its own.",
      ],
    },
    {
      title: "How it grew",
      body: [
        "The first version in the commit history had grading, lesson plans, a chat and a check for AI-written text. Everything added after it also went in on December 7.",
        "The assignment builder and calendar went in first, followed by the connection to Canvas, a learning management system. Scores for each rubric line came next. Class sections, analytics and saved chats were added last.",
      ],
    },
    {
      title: "Assignments and rubrics",
      media: { src: "assignments.png", alt: "Assignment creator showing one saved sample assignment with its total points and three rubric lines" },
      body: [
        "A teacher writes an assignment and builds its rubric one line at a time, giving each line a point value. The app adds up the total. A saved assignment can be put on the calendar or sent to Canvas.",
      ],
      details: [
        "The first version of the Canvas upload did not put the rubric lines inside the rubric. The next commit rebuilt the request, with full, partial and zero ratings for each line.",
      ],
    },
    {
      title: "Grading",
      media: { src: "grading.png", alt: "Grading screen with the sample assignment selected, a typed student answer, the rubric text and the Grade with AI button" },
      body: [
        "Picking a saved assignment fills in its rubric. The teacher pastes in a student's answer, or imports a submission from Canvas, and asks for a suggested grade with written feedback. Another button sends the text to Sapling's detector to estimate whether an AI wrote it.",
        "An early version of the Canvas step used the AI's feedback as the comment to the student. It was changed so the teacher has a separate comment box, with the option to copy the AI's text into it. Nothing is posted until the teacher presses the button.",
      ],
      details: [
        "Grading uses the Llama 3.1 8B Instant model through Groq's service. When a Canvas rubric is attached, the app asks for a score and a note on each line in JSON, at a temperature of 0.2, and the teacher can edit every score. If the reply cannot be read that way, it falls back to a written review.",
        "A second screen for Canvas works a little differently: it fills the comment box with the AI's text, which the teacher can edit before posting.",
      ],
    },
    {
      title: "Lesson planning and chat",
      media: { src: "calendar.png", alt: "Weekly lesson calendar with the sample assignment placed on it. It was entered as due December 30 and appears on December 29" },
      body: [
        "The lesson form takes a topic, subject and grade level and asks the model for a nine-part plan, from learning objectives to a closing activity. Plans can be saved and placed on a weekly calendar.",
        "The chat can start things too. Ask it to create an assignment or a lesson plan and the reply comes with a button that adds it to the app. Earlier chats are saved in the browser.",
        "A separate analytics screen reads class averages and recent grades from Canvas.",
      ],
    },
    {
      title: "What did not get finished",
      media: { src: "overview.png", alt: "EduAI front dashboard with placeholder recent activity entries and five built-in example classes" },
      body: [
        "Our slides planned a custom fine-tuned grading model. The app uses a ready-made model with written instructions instead. The code has no Schoology connection, although the app's front page still mentions one. Lesson plans are not checked against any list of standards.",
        "Assignments, lesson plans and calendar entries are lost when the page is reloaded. The recent activity list on the first screen is placeholder text, and the classes it counts are built-in examples.",
      ],
      details: [
        "The chat greeting offers to grade work and schedule things, but neither is wired to the grading queue or the calendar, so the queue for approving AI grades never fills.",
        "Auto-schedule requests a lesson plan and then puts only numbered titles on the calendar.",
        "Due dates are read as midnight UTC. On a computer set to Pacific time, a date typed as December 30 shows as December 29.",
      ],
    },
  ],
  tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Groq (Llama 3.1 8B Instant)", "Canvas LMS API", "Sapling AI detector", "Vercel"],
};

export default page;
