import type { ProjectPageData } from "./types";

const page: ProjectPageData = {
  id: "asl",
  title: "Real-time ASL translator",
  dates: "September 2025 – December 2025",
  affiliation: "Science fair project: 3rd place at Synopsys and the IEEE Electrotechnology Award",
  links: [
    { intro: "The published code, set up for ten words, is", label: "on GitHub", href: "https://github.com/vihaan-k-mehta/asl-translator" },
  ],
  intro: [
    "American Sign Language is a complete language with its own grammar, signed with the hands and the face. Someone who signs can still get stuck when the other person does not, for example in a shop or at a doctor's office, where an interpreter is not always available.",
    "I called my project Gestura. The goal in my research plan was a system that reads signs through a camera and answers with text or speech, and that also turns typed or spoken words into animated signs. My abstract and poster below describe the whole project. The sections after it walk through my published code, which reads one hand and is set up for ten words.",
  ],
  banner: [],
  sections: [
    {
      title: "What I set out to build",
      body: ["These are design targets from my research plan, dated November 2025. They are targets, not results."],
      table: {
        head: ["Design target", "Value"],
        rows: [
          ["Signs or phrases recognized", "At least 20, at 90% average accuracy or better"],
          ["Delay from sign to text or speech", "2 seconds or less"],
          ["Delay before an animated sign appears", "1 second or less"],
          ["Total cost", "$100 or less"],
          ["Internet after training", "Not needed"],
        ],
      },
    },
    {
      title: "My abstract and poster",
      media: { src: "poster.jpg", alt: "My science fair poster for Gestura, a two-way ASL system: purpose, background, design goal, method, materials, graphs of accuracy and vocabulary size, results, conclusion, and screenshots of ASL to speech and speech to ASL." },
      links: [{ label: "Open the poster full size", href: "media/asl/poster.jpg" }],
      body: [
        "There are many people who use American Sign Language (ASL) as a means of communication but still face a lot of barriers when communicating with people who do not understand ASL. The aim of this project was to create a real-time ASL-to-text translation system using machine learning and computer vision to improve accessibility for these people.",
        "A web application was developed using MediaPipe to detect hand landmarks and a neural network using the MS-ASL (Microsoft American Sign Language) dataset, which has more than 25,000 videos of signs labeled for classification. Initially, a model was trained to identify numbers from one to ten using machine learning, achieving a 100% accuracy rate. The vocabulary was later expanded to 100 words commonly used by many people. Initially, it achieved 80% accuracy on the first test but failed due to similar handshapes for some signs. After retraining, it achieved a 96% accuracy rate.",
        "Finally, a large-scale model was developed with a vocabulary of more than 2,700 words. Initially, it achieved 76% accuracy but later reached a 95% accuracy rate after extensive retraining on a more powerful GPU for a longer period. The only challenge was identifying similar signs; hence, more signs are needed to improve accuracy. The use of machine learning is a great way to improve accessibility for people who use ASL as a means of communication.",
      ],
    },
    {
      title: "Turning a hand into numbers",
      body: [
        "MediaPipe, a hand tracking library from Google, finds 21 points on a hand: the wrist, the finger joints and the fingertips. Each point has an x, y and z value, so one video frame becomes 63 numbers.",
        "The network never sees the picture, only those numbers. The code follows a single hand. If it finds none, it fills that frame with zeros.",
      ],
      media: { src: "hand-points.svg", alt: "Diagram of a hand with the 21 MediaPipe points numbered 0 at the wrist to 20 at the tip of the little finger" },
    },
    {
      title: "Reading a sign over time",
      body: [
        "Many signs are movements, so the program does not judge one frame by itself. It keeps the last 30 frames and passes them together to a neural network with LSTM layers, which are made for sequences.",
        "The network scores ten words: hello, thanks, yes, no, please, help, stop, good, bad and sorry. The word written on the video only changes when a new score is above 0.7.",
        "The data preparation script is written for MS-ASL, a public Microsoft dataset with 1,000 signs in more than 25,000 videos.",
      ],
      media: { src: "pipeline.svg", alt: "Diagram of the steps: webcam frame, 21 hand points from MediaPipe, the last 30 frames, a neural network, and one of 10 words" },
      links: [{ label: "The MS-ASL paper", href: "https://arxiv.org/abs/1812.01053" }],
      details: [
        "The network has three LSTM layers with 64, 128 and 64 units, then dense layers of 64 and 32 units and a softmax output with one value for each word.",
        "The training script is set to use the Adam optimizer and categorical cross-entropy for 50 epochs in batches of 32, and to hold back 20% of the clips for testing.",
      ],
    },
    {
      title: "Limits of the published code",
      body: [
        "The published code reads one hand and one sign at a time. It does not use the face or ASL grammar, so it cannot follow a conversation.",
        "It shows its answer on screen as text.",
      ],
    },
    {
      title: "Changes after the science fair",
      body: [
        "In December 2026 two changes were made to the published code with Claude Code. They are not part of the results in my abstract.",
        "The program is now written to say each new word aloud as well as show it. It also measures every hand point from the wrist, so that where the hand sits in the frame matters less. Both were tested with stand-ins, not yet with a camera and a trained model, and a model trained on the old numbers has to be trained again.",
      ],
    },
    {
      title: "Next steps",
      body: [
        "My project notebook lists bigger steps: full sentences, better tracking of movement, facial expressions and a version for phones.",
      ],
    },
  ],
  tools: ["Python", "MediaPipe", "OpenCV", "TensorFlow", "NumPy", "scikit-learn"],
};

export default page;
