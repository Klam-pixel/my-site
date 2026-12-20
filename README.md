# Kyle Meister — Communications, Journalism & Agentic AI Portfolio

**Live portfolio:** [bluestranger.com](https://bluestranger.com)

This is the professional portfolio of Kyle Meister, a Communications student at the University of Maryland with experience in journalism and photojournalism and a growing interest in agentic AI. His work combines careful research, interviews, clear writing, and visual storytelling to give readers an informed view of the subjects he covers.

The portfolio brings together published reporting for *The Advocate* at Montgomery College, photo stories and event coverage, and interview-based features for *Most Magazine*. It also includes background on Kyle’s approach to communications and storytelling and a growing collection of projects exploring practical uses for agentic AI.

## Explore the portfolio

- [Writing and reporting](https://bluestranger.com/writing/): campus and community reporting, student life, civic engagement, photojournalism, and magazine features.
- [About Kyle](https://bluestranger.com/about/): communications studies, journalism background, interests, and contact information.
- [Agentic AI projects](https://bluestranger.com/agentic-ai/): an evolving collection of experiments and lessons from building with AI agents.

For professional inquiries, contact [kyle@bluestranger.com](mailto:kyle@bluestranger.com).

## Run the site locally

The website is a static site in the `site/` directory. With Python 3 installed, run:

```bash
python3 serve.py
```

Then open [http://127.0.0.1:8000](http://127.0.0.1:8000). The server builds a temporary copy on startup. Restart it after editing a page.

Edit the `index.tmpl` files in `site/` and link to directory URLs. On pushes to `main`, GitHub Actions runs `python3 build.py public` and deploys the generated pages, sitemap and assets.
