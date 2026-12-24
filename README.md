<p align="center">
  <a href="https://amiradnanptcl-hue.github.io/cadet-ascent-murree/">
    <img src="docs/assets/images/alpine-sky-bridge.jpg" width="100%" alt="Cadet Ascent, Alpine Edition. A cadet runs across Sky Bridge in the Murree hills.">
  </a>
</p>

# Cadet Ascent · Alpine Edition

**[Play on GitHub Pages](https://amiradnanptcl-hue.github.io/cadet-ascent-murree/)** &nbsp; · &nbsp; [Play on Vercel](https://cadet-ascent-murree.vercel.app/alpine/) &nbsp; · &nbsp; [Mock exam guide](#mock-exam) &nbsp; · &nbsp; [Run locally](#run-locally)

It’s parade morning in the Murree hills. At the academy gate, four messages need checking. In the glasshouse, the science team is waiting for help. At the radio tower, the morning news is about to go live. Help Mishal collect six subject badges and meet the interview panel for her seventh.

Independent **Class VIII entry practice** for students preparing for Fatima Girls Cadet College, Murree, using Class VII skills and the 2027–28 test outline. The campus and story are fictional. The questions are original practice material. This is an unofficial study aid.

## Your first mission

1. Choose **Play as** to keep Mishal, choose another cadet or use a nickname.
2. Open **Map** and pick a subject. Follow the gold tokens to four question checkpoints. Choose **Question** to go straight to the next problem.
3. Read the explanation after each answer. Use **Progress** to revisit the questions you missed.

| Move | Touch | Keyboard |
| --- | --- | --- |
| Change lanes | Swipe left or right | ← or → |
| Jump | Tap or swipe up | Space or ↑ |
| Choose an answer | Tap an option | 1–4 or ۱–۴ |
| Pause the run | Tap pause | Esc |

<p align="center">
  <img src="docs/assets/images/summit.webp" width="49%" alt="The opening scene in the Murree hills">
  <img src="docs/assets/images/campus.webp" width="49%" alt="The illustrated academy campus">
</p>

**Free run** mixes questions from four subjects. A correct answer attracts tokens. After a mistake, the pace slows and movement cues help you recover. **Track only** lets you learn the controls. Your run score never changes your exam marks.

**Practice** offers 343 questions across 46 chapters. **3D lab** lets you rotate molecules and geometric shapes, zoom in and answer questions about what you see. On slower devices, open the field guide and select **Light mode**.

### اردو اور اسلامیات

اردو اور اسلامیات کے سوالات، اختیارات اور وضاحتیں اردو میں ہیں۔ تحریری مشق کے لیے **اردو** میں **تحریر اور محاورے** چنیں۔ خط، درخواست یا مضمون لکھیں، پھر پانچ محاورے اپنے جملوں میں استعمال کریں۔ آپ اردو کی بورڈ استعمال کر سکتی ہیں یا اپنی کاپی پر لکھ سکتی ہیں۔

## Mock exam

Start **Mock test** when you want a whole paper. Flag any question you want to revisit and use the question map to return to it. Check your work before submitting. Submission locks the answers and reveals the explanations and marking guides.

| Station | Practice bank | Mock exam | Marks |
| --- | ---: | --- | ---: |
| English | 60 | 20 grammar questions, one writing task and five proverbs | 30 |
| Science | 72 | 20 questions | 20 |
| Maths | 70 | 20 questions | 20 |
| اسلامیات | 49 | ۲۰ معروضی سوالات | 20 |
| اردو | 60 | ۲۰ معروضی سوالات، ایک تحریر اور پانچ محاورے | 30 |
| Current affairs | 32 | 20 questions on Pakistan and South Asia in 2025–26 | 20 |
| Interview | — | Introduction, etiquette, attitude and goals | 10 |
| **Total** | **343** | **125 tasks** | **150** |

The game checks 120 multiple-choice answers. A parent or teacher uses the checklists for 20 writing marks and 10 interview marks. The interview is spoken aloud to a listener. It needs no microphone. For the syllabus and source links, open **Practice → Syllabus & sources**.

## Saved progress

Profiles, scores and written answers stay in the current browser when local storage is available. Use fictional details for writing practice. Return to the **same site, device and browser** to resume. The Vercel and GitHub Pages copies keep separate saves. Anyone using that browser profile can see locally saved work.

## Run locally

Serve the `docs` directory from the repository root. The game bundles Three.js, its fonts, illustrations and sound effects.

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory docs
```

Open [localhost on port 8080](http://127.0.0.1:8080/). To check the question bank, scoring, asset paths and share card, run these commands with Node.js 20 or later.

```sh
node --check docs/academy.js
node tests/check-game.mjs
node tests/check-site.mjs
```

## Project files

| Path | Purpose |
| --- | --- |
| [docs](docs/) | Static game files for the main and `/alpine/` entry points |
| [academy.js](docs/academy.js) | Question data, marking, player profiles, missions and 3D scenes |
| [ascent.css](docs/ascent.css) | Responsive layout, type, animation and right-to-left styles |
| [assets](docs/assets/) | Game art, share image, audio and fonts |
| [tests](tests/) | Reproducible checks for 12 sample papers and the hosted site |
| [Third-party notices](notices/) | Library and typeface licences |

The college name and crest identify the admissions target. The project makes no claim of affiliation or ownership of the college’s marks.
