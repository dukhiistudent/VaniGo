export type ChallengeType = "SELECT" | "ASSIST";

export type ChallengeSeed = {
  order: number;
  type: ChallengeType;
  question: string;
  options: { text: string; correct: boolean }[];
};

export type LessonSeed = {
  order: number;
  title: string;
  challenges: ChallengeSeed[];
};

export type UnitSeed = {
  order: number;
  title: string;
  description: string;
  lessons: LessonSeed[];
};

export type CourseSeed = {
  title: string;
  imageSrc: string;
  units: UnitSeed[];
};

const select = (
  order: number,
  question: string,
  correct: string,
  distractors: string[]
): ChallengeSeed => ({
  order,
  type: "SELECT",
  question,
  options: [
    { text: correct, correct: true },
    ...distractors.map((text) => ({ text, correct: false })),
  ],
});

const assist = (
  order: number,
  question: string,
  correct: string,
  distractors: string[]
): ChallengeSeed => ({
  order,
  type: "ASSIST",
  question,
  options: [
    { text: correct, correct: true },
    ...distractors.map((text) => ({ text, correct: false })),
  ],
});

/**
 * Starter curriculum for English-speaking beginners.
 *
 * The Sanskrit examples are original beginner-learning sentences rather than
 * quotations from a particular English or Sanskrit edition of the Ramayana.
 * Have a qualified Sanskrit editor review the curriculum before a public launch.
 */
export const vanigoCourse: CourseSeed = {
  title: "Sanskrit Through the Ramayana",
  imageSrc: "/sanskrit.svg",
  units: [
    {
      order: 1,
      title: "Ayodhya: Meet the Characters",
      description:
        "Meet the people at the heart of the story and learn your first Sanskrit words.",
      lessons: [
        {
          order: 1,
          title: "Meet Rama and Sita",
          challenges: [
            select(1, "Choose the Sanskrit form for Rama.", "रामः (rāmaḥ)", [
              "सीता (sītā)",
              "वनम् (vanam)",
            ]),
            select(2, "Choose the Sanskrit form for Sita.", "सीता (sītā)", [
              "रामः (rāmaḥ)",
              "नदी (nadī)",
            ]),
            assist(3, "रामः (rāmaḥ)", "Rama", ["Sita", "Forest"]),
            assist(4, "सीता (sītā)", "Sita", ["Rama", "River"]),
            select(5, "Which word means “forest”?", "वनम् (vanam)", [
              "नगरम् (nagaram)",
              "फलम् (phalam)",
            ]),
          ],
        },
        {
          order: 2,
          title: "The Royal Family",
          challenges: [
            select(1, "Which Sanskrit word means “king”?", "राजा (rājā)", [
              "गुरुः (guruḥ)",
              "मित्रम् (mitram)",
            ]),
            select(
              2,
              "Which word means “prince”?",
              "राजकुमारः (rājakumāraḥ)",
              ["बालिका (bālikā)", "नदी (nadī)"]
            ),
            assist(3, "पिता (pitā)", "Father", ["Mother", "Teacher"]),
            assist(4, "माता (mātā)", "Mother", ["Father", "Friend"]),
            select(
              5,
              "Choose the Sanskrit form for Lakshmana.",
              "लक्ष्मणः (lakṣmaṇaḥ)",
              ["हनुमान् (hanumān)", "दशरथः (daśarathaḥ)"]
            ),
          ],
        },
        {
          order: 3,
          title: "Names and Pronouns",
          challenges: [
            assist(1, "अहम् (aham)", "I", ["You", "He"]),
            assist(2, "त्वम् (tvam)", "You", ["I", "She"]),
            assist(3, "सः (saḥ)", "He", ["She", "We"]),
            assist(4, "सा (sā)", "She", ["He", "You"]),
            assist(5, "वयम् (vayam)", "We", ["I", "They"]),
          ],
        },
      ],
    },
    {
      order: 2,
      title: "The Forest Journey",
      description:
        "Explore the world beyond Ayodhya, learn action words, and build simple sentences.",
      lessons: [
        {
          order: 1,
          title: "Places Along the Path",
          challenges: [
            assist(1, "वनम् (vanam)", "Forest", ["River", "Mountain"]),
            assist(2, "नदी (nadī)", "River", ["Forest", "City"]),
            assist(3, "पर्वतः (parvataḥ)", "Mountain", ["Friend", "Water"]),
            assist(4, "आश्रमः (āśramaḥ)", "Hermitage", ["Palace", "Ocean"]),
            select(
              5,
              "Which word means “water”?",
              "जलम् (jalam)",
              ["फलम् (phalam)", "मित्रम् (mitram)"]
            ),
          ],
        },
        {
          order: 2,
          title: "Words for Actions",
          challenges: [
            assist(1, "गच्छति (gacchati)", "Goes", ["Sees", "Speaks"]),
            assist(2, "पश्यति (paśyati)", "Sees", ["Goes", "Eats"]),
            assist(3, "वदति (vadati)", "Speaks", ["Drinks", "Sleeps"]),
            assist(4, "खादति (khādati)", "Eats", ["Sees", "Goes"]),
            assist(5, "पिबति (pibati)", "Drinks", ["Speaks", "Eats"]),
          ],
        },
        {
          order: 3,
          title: "Build Your First Sentences",
          challenges: [
            select(
              1,
              "Choose the meaning of “रामः वनं गच्छति।”",
              "Rama goes to the forest.",
              ["Sita sees Rama.", "Rama drinks water."]
            ),
            select(
              2,
              "In “सीता फलम् खादति”, which word means “eats”?",
              "खादति (khādati)",
              ["सीता (sītā)", "फलम् (phalam)"]
            ),
            select(
              3,
              "In “रामः वनं गच्छति”, who goes?",
              "रामः (rāmaḥ)",
              ["वनम् (vanam)", "सीता (sītā)"]
            ),
            assist(4, "अहं गच्छामि (ahaṃ gacchāmi)", "I go", [
              "You go",
              "He goes",
            ]),
            select(
              5,
              "Which phrase means “I go”?",
              "अहं गच्छामि (ahaṃ gacchāmi)",
              ["सः गच्छति (saḥ gacchati)", "त्वं गच्छसि (tvaṃ gacchasi)"]
            ),
          ],
        },
      ],
    },
    {
      order: 3,
      title: "Hanuman's Mission",
      description:
        "Meet Hanuman and learn the words used in the search for Sita.",
      lessons: [
        {
          order: 1,
          title: "Meet Hanuman",
          challenges: [
            assist(1, "हनुमान् (hanumān)", "Hanuman", [
              "Rama",
              "Lakshmana",
            ]),
            assist(2, "वानरः (vānaraḥ)", "Vanara", ["King", "Messenger"]),
            assist(3, "मित्रम् (mitram)", "Friend", ["Forest", "Ocean"]),
            assist(4, "दूतः (dūtaḥ)", "Messenger", ["Mountain", "River"]),
            select(
              5,
              "Which Sanskrit word means “friend”?",
              "मित्रम् (mitram)",
              ["समुद्रः (samudraḥ)", "आश्रमः (āśramaḥ)"]
            ),
          ],
        },
        {
          order: 2,
          title: "The Search for Sita",
          challenges: [
            assist(1, "समुद्रः (samudraḥ)", "Ocean", ["Forest", "City"]),
            assist(2, "लङ्का (laṅkā)", "Lanka", ["Ayodhya", "River"]),
            assist(3, "अन्वेषणम् (anveṣaṇam)", "Search", [
              "Journey",
              "Friendship",
            ]),
            select(
              4,
              "Which Sanskrit word names the ocean?",
              "समुद्रः (samudraḥ)",
              ["पर्वतः (parvataḥ)", "वनम् (vanam)"]
            ),
            select(
              5,
              "Which word names the place where Sita is held in the story?",
              "लङ्का (laṅkā)",
              ["अयोध्या (ayodhyā)", "किष्किन्धा (kiṣkindhā)"]
            ),
          ],
        },
        {
          order: 3,
          title: "Understand the Scene",
          challenges: [
            select(
              1,
              "What does “हनुमान् सीतां पश्यति” mean?",
              "Hanuman sees Sita.",
              ["Rama sees Hanuman.", "Sita goes to the forest."]
            ),
            select(
              2,
              "In “हनुमान् रामस्य दूतः अस्ति”, what does “दूतः” mean?",
              "Messenger",
              ["King", "Friend"]
            ),
            select(
              3,
              "In “रामः सीतां अन्वेषयति”, who is searching?",
              "रामः (rāmaḥ)",
              ["सीता (sītā)", "हनुमान् (hanumān)"]
            ),
            assist(4, "अस्ति (asti)", "Is", ["Goes", "Sees"]),
            select(
              5,
              "Choose the meaning of “हनुमान् रामस्य दूतः अस्ति।”",
              "Hanuman is Rama's messenger.",
              ["Rama is Hanuman's friend.", "Hanuman sees the ocean."]
            ),
          ],
        },
      ],
    },
  ],
};
