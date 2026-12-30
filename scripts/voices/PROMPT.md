You are adding recorded Sanskrit voices to VaniGo, an app that teaches Sanskrit through the Ramayana.

Repo: https://github.com/dukhiistudent/VaniGo
Branch: feat/ramayana-course

Everything is already planned. `scripts/voices/voice-script.json` lists every line that still needs a recording. Each entry has:
- `say`: the exact Sanskrit text to speak
- `voice_id`: the ElevenLabs voice for that character
- `file`: the exact file name to save it as
- `character`, `unit`, `kind` (letter, word, sentence, chat or story) and `meaning`: context for how to say it

SETUP
1. Check out the branch and run `pnpm install`, then `pnpm voices:script`. This refreshes the list so it holds only missing lines.
2. Use ElevenLabs through its connector if you have one. Otherwise read the key from the ELEVENLABS_API_KEY environment variable. Never print the key, write it to a file or commit it.
3. Check how many credits I have left. Work out which units fit, tell me, and wait for my OK before spending any.

TEST FIRST
4. Record 5 lines from unit 1 with different characters. Let me listen, and wait for my OK.

RECORD
5. Work in this order: unit 1 to unit 20, then the letters (unit 0). Finish one unit before starting the next, so every finished unit is complete.
6. Make one MP3 per entry with model `eleven_v4`, using that entry's `voice_id`. Send only the `say` text. Don't translate, romanise, respell or add anything.
7. Delivery: clear, natural Sanskrit, a little slower than normal speech.
   - letter and word: calm and precise, like a teacher. Say it once.
   - sentence: even and clear, with every ending audible (visarga ः, anusvara ं, final म्).
   - chat and story: in character, using `meaning` for the emotion, but never so dramatic that a beginner can't follow.
8. Save each clip as `public/voice/<file>` with the exact file name. The app finds clips by that name, so this is what places each voice in the right lesson. Don't rename files.
9. Trim silence to about 0.1 seconds at each end and keep the loudness even across voices. Mono MP3, 64 kbps or higher.
10. Skip files that already exist. Never overwrite one or pay for the same line twice.
11. If a request fails, retry it once, then note it and move on. If ElevenLabs refuses a voice because of my plan, or credits run low, stop and tell me. Don't switch to another voice.

FINISH
12. Run `pnpm voices:sync`. This switches the new voices on. It will mention 2 old clips that match no lesson line, which is normal. If it says more than 2, a file name is wrong, so fix it.
13. Run `pnpm build`. Fix anything your changes broke.
14. Commit only `public/voice`, `content/voice.json` and `scripts/voices/voice-script.json` to the same branch, then push.
15. Tell me which units are finished, how many credits you used, what is left, and any lines that sounded wrong so I can check them.

Don't change the lessons, the design or any other code.
