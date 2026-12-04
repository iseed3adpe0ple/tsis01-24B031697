# Reflection (400-600 words)

## From first prompt to launch

I started this TSIS with almost no time: the brief, the submission guide and three days until the deadline. Instead of asking the AI to "make me a website" straight away, I first used it for planning. It asked me questions about facts only I knew — my major, schools, hobbies, internship and plans — and wrote the requirements, the privacy classification and the design before any code existed. Only after that did it write the initial prompt, which already contained the test markers from the submission guide, the privacy rules and the instruction not to invent facts.

The first generated version worked surprisingly well, but it was not correct. It listed this semester's courses as "completed", it described my hobbies with details I had never said, and it was missing my internship and LinkedIn because I had approved the prompt without filling in the brackets. After I gave my real transcript and details, the content became accurate. The biggest technical change came from testing: Lighthouse showed a large layout shift on mobile, caused by the no-JavaScript fallback that made the menu appear and then disappear. Moving those rules into a `<noscript>` stylesheet raised performance from 81 to 100. The agentic review then changed the site again: I removed a link that exposed my student ID, added HSTS and caching headers, gave the language buttons proper accessible names and extended the translation check so the English fallback cannot drift from `en.json`.

## What I verified

I did not want to trust the AI's claims, so most statements in the documentation are backed by something I can show. Every acceptance criterion is mapped to at least one executed test in `tests.csv`; failed tests stay in the file next to their re-runs. I checked the deployed site itself, not only the local copy: HTTPS, the redirect from HTTP, the 404 status, the security headers and the layout on a 375-pixel screen. A friend checked the site on his iPhone in Safari and I checked it on my own phone. For the review findings I looked at the code or the hosted response myself before deciding, and I did not always follow the AI's recommendation — for the student-ID link I chose to remove it rather than edit the privacy document. I also checked factual claims the AI made about the hosting, such as PHP mail being restricted on InfinityFree, against InfinityFree's own documentation.

## Remaining limitations

- Firefox was not tested by anyone; only Chromium browsers and Safari on iPhone were.
- The manual testers gave a general visual verdict rather than following a written test script.
- Language switching depends on JavaScript, so search engines and visitors without JavaScript see only the English version.
- InfinityFree's anti-bot check and free-plan availability are outside my control.
- None of the five checkpoints happened with the teacher; I replaced them with documented self-reviews.

## Next improvement

The next step would be to generate three static language versions at build time (`/kk/`, `/ru/`, `/en/`) from the same JSON dictionaries. That keeps one source of text but removes the dependency on JavaScript, makes `hreflang` honest and lets search engines index all three languages. After that I would add a photo and a short project gallery, and test in Firefox with a written test script for the manual tester.
