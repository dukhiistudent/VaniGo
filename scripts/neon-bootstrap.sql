-- VaniGo Preview Database Bootstrap
-- Run this entire script in Neon Console -> SQL Editor.
-- Creates missing tables and inserts the VaniGo course records.
-- It does not delete or reset existing data.
-- Beginner Sanskrit content should be reviewed by a qualified Sanskrit editor.

DO $$
BEGIN
  CREATE TYPE "type" AS ENUM ('SELECT', 'ASSIST');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END;
$$;

CREATE TABLE IF NOT EXISTS courses (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  image_src TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS units (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  course_id INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  "order" INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS lessons (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  unit_id INTEGER NOT NULL REFERENCES units(id) ON DELETE CASCADE,
  "order" INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS challenges (
  id SERIAL PRIMARY KEY,
  lesson_id INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  type "type" NOT NULL,
  question TEXT NOT NULL,
  "order" INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS challenge_options (
  id SERIAL PRIMARY KEY,
  challenge_id INTEGER NOT NULL REFERENCES challenges(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  correct BOOLEAN NOT NULL,
  image_src TEXT,
  audio_src TEXT
);

CREATE TABLE IF NOT EXISTS challenge_progress (
  id SERIAL PRIMARY KEY,
  user_id TEXT NOT NULL,
  challenge_id INTEGER NOT NULL REFERENCES challenges(id) ON DELETE CASCADE,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  CONSTRAINT challenge_progress_user_challenge_unique UNIQUE (user_id, challenge_id)
);

CREATE TABLE IF NOT EXISTS user_progress (
  user_id TEXT PRIMARY KEY,
  user_name TEXT NOT NULL DEFAULT 'User',
  user_image_src TEXT NOT NULL DEFAULT '/mascot.svg',
  active_course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
  hearts INTEGER NOT NULL DEFAULT 5,
  points INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS user_subscription (
  id SERIAL PRIMARY KEY,
  user_id TEXT NOT NULL UNIQUE,
  stripe_customer_id TEXT NOT NULL UNIQUE,
  stripe_subscription_id TEXT NOT NULL UNIQUE,
  stripe_price_id TEXT NOT NULL,
  stripe_current_period_end TIMESTAMP NOT NULL
);

DO $vanigo_seed$
DECLARE
  v_course_id INTEGER;
  v_unit_id INTEGER;
  v_lesson_id INTEGER;
  v_challenge_id INTEGER;
  v_option_count INTEGER;
  unit_rec RECORD;
  lesson_rec RECORD;
  challenge_rec RECORD;
  option_rec RECORD;
BEGIN
  SELECT id INTO v_course_id
  FROM courses
  WHERE title = 'Sanskrit Through the Ramayana'
  ORDER BY id LIMIT 1;

  IF v_course_id IS NULL THEN
    INSERT INTO courses (title, image_src)
    VALUES ('Sanskrit Through the Ramayana', '/sanskrit.svg')
    RETURNING id INTO v_course_id;
  END IF;

  FOR unit_rec IN
    SELECT * FROM (VALUES
      (1, 'Ayodhya: Meet the Characters', 'Meet the people at the heart of the story and learn your first Sanskrit words.'),
      (2, 'The Forest Journey', 'Explore the world beyond Ayodhya, learn action words, and build simple sentences.'),
      (3, 'Hanuman''s Mission', 'Meet Hanuman and learn the words used in the search for Sita.')
    ) AS u(unit_order, unit_title, unit_description)
  LOOP
    SELECT id INTO v_unit_id
    FROM units
    WHERE course_id = v_course_id AND "order" = unit_rec.unit_order
    ORDER BY id LIMIT 1;

    IF v_unit_id IS NULL THEN
      INSERT INTO units (title, description, course_id, "order")
      VALUES (unit_rec.unit_title, unit_rec.unit_description, v_course_id, unit_rec.unit_order)
      RETURNING id INTO v_unit_id;
    ELSIF (SELECT title FROM units WHERE id = v_unit_id) <> unit_rec.unit_title THEN
      RAISE EXCEPTION 'Unit order % already exists with a different title.', unit_rec.unit_order;
    END IF;

    FOR lesson_rec IN
      SELECT * FROM (VALUES
      (1, 1, 'Meet Rama and Sita', '[{"challenge_order":1,"challenge_type":"SELECT","question":"Choose the Sanskrit form for Rama.","options":[{"option_text":"रामः (rāmaḥ)","correct":true},{"option_text":"सीता (sītā)","correct":false},{"option_text":"वनम् (vanam)","correct":false}]},{"challenge_order":2,"challenge_type":"SELECT","question":"Choose the Sanskrit form for Sita.","options":[{"option_text":"सीता (sītā)","correct":true},{"option_text":"रामः (rāmaḥ)","correct":false},{"option_text":"नदी (nadī)","correct":false}]},{"challenge_order":3,"challenge_type":"ASSIST","question":"रामः (rāmaḥ)","options":[{"option_text":"Rama","correct":true},{"option_text":"Sita","correct":false},{"option_text":"Forest","correct":false}]},{"challenge_order":4,"challenge_type":"ASSIST","question":"सीता (sītā)","options":[{"option_text":"Sita","correct":true},{"option_text":"Rama","correct":false},{"option_text":"River","correct":false}]},{"challenge_order":5,"challenge_type":"SELECT","question":"Which word means “forest”?","options":[{"option_text":"वनम् (vanam)","correct":true},{"option_text":"नगरम् (nagaram)","correct":false},{"option_text":"फलम् (phalam)","correct":false}]}]'::jsonb),
      (1, 2, 'The Royal Family', '[{"challenge_order":1,"challenge_type":"SELECT","question":"Which Sanskrit word means “king”?","options":[{"option_text":"राजा (rājā)","correct":true},{"option_text":"गुरुः (guruḥ)","correct":false},{"option_text":"मित्रम् (mitram)","correct":false}]},{"challenge_order":2,"challenge_type":"SELECT","question":"Which word means “prince”?","options":[{"option_text":"राजकुमारः (rājakumāraḥ)","correct":true},{"option_text":"बालिका (bālikā)","correct":false},{"option_text":"नदी (nadī)","correct":false}]},{"challenge_order":3,"challenge_type":"ASSIST","question":"पिता (pitā)","options":[{"option_text":"Father","correct":true},{"option_text":"Mother","correct":false},{"option_text":"Teacher","correct":false}]},{"challenge_order":4,"challenge_type":"ASSIST","question":"माता (mātā)","options":[{"option_text":"Mother","correct":true},{"option_text":"Father","correct":false},{"option_text":"Friend","correct":false}]},{"challenge_order":5,"challenge_type":"SELECT","question":"Choose the Sanskrit form for Lakshmana.","options":[{"option_text":"लक्ष्मणः (lakṣmaṇaḥ)","correct":true},{"option_text":"हनुमान् (hanumān)","correct":false},{"option_text":"दशरथः (daśarathaḥ)","correct":false}]}]'::jsonb),
      (1, 3, 'Names and Pronouns', '[{"challenge_order":1,"challenge_type":"ASSIST","question":"अहम् (aham)","options":[{"option_text":"I","correct":true},{"option_text":"You","correct":false},{"option_text":"He","correct":false}]},{"challenge_order":2,"challenge_type":"ASSIST","question":"त्वम् (tvam)","options":[{"option_text":"You","correct":true},{"option_text":"I","correct":false},{"option_text":"She","correct":false}]},{"challenge_order":3,"challenge_type":"ASSIST","question":"सः (saḥ)","options":[{"option_text":"He","correct":true},{"option_text":"She","correct":false},{"option_text":"We","correct":false}]},{"challenge_order":4,"challenge_type":"ASSIST","question":"सा (sā)","options":[{"option_text":"She","correct":true},{"option_text":"He","correct":false},{"option_text":"You","correct":false}]},{"challenge_order":5,"challenge_type":"ASSIST","question":"वयम् (vayam)","options":[{"option_text":"We","correct":true},{"option_text":"I","correct":false},{"option_text":"They","correct":false}]}]'::jsonb),
      (2, 1, 'Places Along the Path', '[{"challenge_order":1,"challenge_type":"ASSIST","question":"वनम् (vanam)","options":[{"option_text":"Forest","correct":true},{"option_text":"River","correct":false},{"option_text":"Mountain","correct":false}]},{"challenge_order":2,"challenge_type":"ASSIST","question":"नदी (nadī)","options":[{"option_text":"River","correct":true},{"option_text":"Forest","correct":false},{"option_text":"City","correct":false}]},{"challenge_order":3,"challenge_type":"ASSIST","question":"पर्वतः (parvataḥ)","options":[{"option_text":"Mountain","correct":true},{"option_text":"Friend","correct":false},{"option_text":"Water","correct":false}]},{"challenge_order":4,"challenge_type":"ASSIST","question":"आश्रमः (āśramaḥ)","options":[{"option_text":"Hermitage","correct":true},{"option_text":"Palace","correct":false},{"option_text":"Ocean","correct":false}]},{"challenge_order":5,"challenge_type":"SELECT","question":"Which word means “water”?","options":[{"option_text":"जलम् (jalam)","correct":true},{"option_text":"फलम् (phalam)","correct":false},{"option_text":"मित्रम् (mitram)","correct":false}]}]'::jsonb),
      (2, 2, 'Words for Actions', '[{"challenge_order":1,"challenge_type":"ASSIST","question":"गच्छति (gacchati)","options":[{"option_text":"Goes","correct":true},{"option_text":"Sees","correct":false},{"option_text":"Speaks","correct":false}]},{"challenge_order":2,"challenge_type":"ASSIST","question":"पश्यति (paśyati)","options":[{"option_text":"Sees","correct":true},{"option_text":"Goes","correct":false},{"option_text":"Eats","correct":false}]},{"challenge_order":3,"challenge_type":"ASSIST","question":"वदति (vadati)","options":[{"option_text":"Speaks","correct":true},{"option_text":"Drinks","correct":false},{"option_text":"Sleeps","correct":false}]},{"challenge_order":4,"challenge_type":"ASSIST","question":"खादति (khādati)","options":[{"option_text":"Eats","correct":true},{"option_text":"Sees","correct":false},{"option_text":"Goes","correct":false}]},{"challenge_order":5,"challenge_type":"ASSIST","question":"पिबति (pibati)","options":[{"option_text":"Drinks","correct":true},{"option_text":"Speaks","correct":false},{"option_text":"Eats","correct":false}]}]'::jsonb),
      (2, 3, 'Build Your First Sentences', '[{"challenge_order":1,"challenge_type":"SELECT","question":"Choose the meaning of “रामः वनं गच्छति।”","options":[{"option_text":"Rama goes to the forest.","correct":true},{"option_text":"Sita sees Rama.","correct":false},{"option_text":"Rama drinks water.","correct":false}]},{"challenge_order":2,"challenge_type":"SELECT","question":"In “सीता फलम् खादति”, which word means “eats”?","options":[{"option_text":"खादति (khādati)","correct":true},{"option_text":"सीता (sītā)","correct":false},{"option_text":"फलम् (phalam)","correct":false}]},{"challenge_order":3,"challenge_type":"SELECT","question":"In “रामः वनं गच्छति”, who goes?","options":[{"option_text":"रामः (rāmaḥ)","correct":true},{"option_text":"वनम् (vanam)","correct":false},{"option_text":"सीता (sītā)","correct":false}]},{"challenge_order":4,"challenge_type":"ASSIST","question":"अहं गच्छामि (ahaṃ gacchāmi)","options":[{"option_text":"I go","correct":true},{"option_text":"You go","correct":false},{"option_text":"He goes","correct":false}]},{"challenge_order":5,"challenge_type":"SELECT","question":"Which phrase means “I go”?","options":[{"option_text":"अहं गच्छामि (ahaṃ gacchāmi)","correct":true},{"option_text":"सः गच्छति (saḥ gacchati)","correct":false},{"option_text":"त्वं गच्छसि (tvaṃ gacchasi)","correct":false}]}]'::jsonb),
      (3, 1, 'Meet Hanuman', '[{"challenge_order":1,"challenge_type":"ASSIST","question":"हनुमान् (hanumān)","options":[{"option_text":"Hanuman","correct":true},{"option_text":"Rama","correct":false},{"option_text":"Lakshmana","correct":false}]},{"challenge_order":2,"challenge_type":"ASSIST","question":"वानरः (vānaraḥ)","options":[{"option_text":"Vanara","correct":true},{"option_text":"King","correct":false},{"option_text":"Messenger","correct":false}]},{"challenge_order":3,"challenge_type":"ASSIST","question":"मित्रम् (mitram)","options":[{"option_text":"Friend","correct":true},{"option_text":"Forest","correct":false},{"option_text":"Ocean","correct":false}]},{"challenge_order":4,"challenge_type":"ASSIST","question":"दूतः (dūtaḥ)","options":[{"option_text":"Messenger","correct":true},{"option_text":"Mountain","correct":false},{"option_text":"River","correct":false}]},{"challenge_order":5,"challenge_type":"SELECT","question":"Which Sanskrit word means “friend”?","options":[{"option_text":"मित्रम् (mitram)","correct":true},{"option_text":"समुद्रः (samudraḥ)","correct":false},{"option_text":"आश्रमः (āśramaḥ)","correct":false}]}]'::jsonb),
      (3, 2, 'The Search for Sita', '[{"challenge_order":1,"challenge_type":"ASSIST","question":"समुद्रः (samudraḥ)","options":[{"option_text":"Ocean","correct":true},{"option_text":"Forest","correct":false},{"option_text":"City","correct":false}]},{"challenge_order":2,"challenge_type":"ASSIST","question":"लङ्का (laṅkā)","options":[{"option_text":"Lanka","correct":true},{"option_text":"Ayodhya","correct":false},{"option_text":"River","correct":false}]},{"challenge_order":3,"challenge_type":"ASSIST","question":"अन्वेषणम् (anveṣaṇam)","options":[{"option_text":"Search","correct":true},{"option_text":"Journey","correct":false},{"option_text":"Friendship","correct":false}]},{"challenge_order":4,"challenge_type":"SELECT","question":"Which Sanskrit word names the ocean?","options":[{"option_text":"समुद्रः (samudraḥ)","correct":true},{"option_text":"पर्वतः (parvataḥ)","correct":false},{"option_text":"वनम् (vanam)","correct":false}]},{"challenge_order":5,"challenge_type":"SELECT","question":"Which word names the place where Sita is held in the story?","options":[{"option_text":"लङ्का (laṅkā)","correct":true},{"option_text":"अयोध्या (ayodhyā)","correct":false},{"option_text":"किष्किन्धा (kiṣkindhā)","correct":false}]}]'::jsonb),
      (3, 3, 'Understand the Scene', '[{"challenge_order":1,"challenge_type":"SELECT","question":"What does “हनुमान् सीतां पश्यति” mean?","options":[{"option_text":"Hanuman sees Sita.","correct":true},{"option_text":"Rama sees Hanuman.","correct":false},{"option_text":"Sita goes to the forest.","correct":false}]},{"challenge_order":2,"challenge_type":"SELECT","question":"In “हनुमान् रामस्य दूतः अस्ति”, what does “दूतः” mean?","options":[{"option_text":"Messenger","correct":true},{"option_text":"King","correct":false},{"option_text":"Friend","correct":false}]},{"challenge_order":3,"challenge_type":"SELECT","question":"In “रामः सीतां अन्वेषयति”, who is searching?","options":[{"option_text":"रामः (rāmaḥ)","correct":true},{"option_text":"सीता (sītā)","correct":false},{"option_text":"हनुमान् (hanumān)","correct":false}]},{"challenge_order":4,"challenge_type":"ASSIST","question":"अस्ति (asti)","options":[{"option_text":"Is","correct":true},{"option_text":"Goes","correct":false},{"option_text":"Sees","correct":false}]},{"challenge_order":5,"challenge_type":"SELECT","question":"Choose the meaning of “हनुमान् रामस्य दूतः अस्ति।”","options":[{"option_text":"Hanuman is Rama''s messenger.","correct":true},{"option_text":"Rama is Hanuman''s friend.","correct":false},{"option_text":"Hanuman sees the ocean.","correct":false}]}]'::jsonb)
      ) AS l(unit_order, lesson_order, lesson_title, lesson_challenges)
      WHERE unit_order = unit_rec.unit_order
    LOOP
      SELECT id INTO v_lesson_id
      FROM lessons
      WHERE unit_id = v_unit_id AND "order" = lesson_rec.lesson_order
      ORDER BY id LIMIT 1;

      IF v_lesson_id IS NULL THEN
        INSERT INTO lessons (title, unit_id, "order")
        VALUES (lesson_rec.lesson_title, v_unit_id, lesson_rec.lesson_order)
        RETURNING id INTO v_lesson_id;
      ELSIF (SELECT title FROM lessons WHERE id = v_lesson_id) <> lesson_rec.lesson_title THEN
        RAISE EXCEPTION 'Lesson order % in unit % already exists with a different title.',
          lesson_rec.lesson_order, unit_rec.unit_order;
      END IF;

      FOR challenge_rec IN
        SELECT * FROM jsonb_to_recordset(lesson_rec.lesson_challenges)
        AS x(challenge_order INTEGER, challenge_type TEXT, question TEXT, options JSONB)
      LOOP
        SELECT id INTO v_challenge_id
        FROM challenges
        WHERE lesson_id = v_lesson_id AND "order" = challenge_rec.challenge_order
        ORDER BY id LIMIT 1;

        IF v_challenge_id IS NULL THEN
          INSERT INTO challenges (lesson_id, type, question, "order")
          VALUES (
            v_lesson_id,
            challenge_rec.challenge_type::"type",
            challenge_rec.question,
            challenge_rec.challenge_order
          )
          RETURNING id INTO v_challenge_id;
        END IF;

        SELECT COUNT(*) INTO v_option_count
        FROM challenge_options
        WHERE challenge_id = v_challenge_id;

        IF v_option_count = 0 THEN
          FOR option_rec IN
            SELECT * FROM jsonb_to_recordset(challenge_rec.options)
            AS o(option_text TEXT, correct BOOLEAN)
          LOOP
            INSERT INTO challenge_options (challenge_id, text, correct)
            VALUES (v_challenge_id, option_rec.option_text, option_rec.correct);
          END LOOP;
        END IF;
      END LOOP;
    END LOOP;
  END LOOP;
END;
$vanigo_seed$;

SELECT
  (SELECT COUNT(*) FROM courses WHERE title = 'Sanskrit Through the Ramayana') AS vanigo_courses,
  (SELECT COUNT(*) FROM units u JOIN courses c ON c.id = u.course_id WHERE c.title = 'Sanskrit Through the Ramayana') AS units,
  (SELECT COUNT(*) FROM lessons l JOIN units u ON u.id = l.unit_id JOIN courses c ON c.id = u.course_id WHERE c.title = 'Sanskrit Through the Ramayana') AS lessons,
  (SELECT COUNT(*) FROM challenges ch JOIN lessons l ON l.id = ch.lesson_id JOIN units u ON u.id = l.unit_id JOIN courses c ON c.id = u.course_id WHERE c.title = 'Sanskrit Through the Ramayana') AS challenges,
  (SELECT COUNT(*) FROM challenge_options o JOIN challenges ch ON ch.id = o.challenge_id JOIN lessons l ON l.id = ch.lesson_id JOIN units u ON u.id = l.unit_id JOIN courses c ON c.id = u.course_id WHERE c.title = 'Sanskrit Through the Ramayana') AS challenge_options;
