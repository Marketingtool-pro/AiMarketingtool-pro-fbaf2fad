module.exports = [
  {
    "slug": "academic-writer",
    "name": "Academic Writer",
    "badge": "Content Writing",
    "badgeColor": "#01b574",
    "description": "Drafts an essay or paper section with a clear argument.",
    "heroVideo": "/media/videos/4k-meta-universe-ai-intelligent-robot-4k-2025-12-09-07-47-47-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "research",
        "name": "Research",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "citation",
        "name": "Citations",
        "icon": "\ud83d\udcd1"
      },
      {
        "id": "formatting",
        "name": "Formatting",
        "icon": "\ud83d\udcdd"
      }
    ],
    "tips": [
      {
        "title": "Define Your Topic",
        "desc": "Be specific about the subject for focused content."
      },
      {
        "title": "Set Target Length",
        "desc": "Specify word count for appropriate depth."
      },
      {
        "title": "Know Your Reader",
        "desc": "Describe your audience for the right tone and level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Topic and instructions",
        "type": "textarea",
        "placeholder": "e.g. Introduction for a 2nd-year essay on remote work and productivity. Argue that hybrid works best.",
        "required": true
      },
      {
        "name": "tone",
        "label": "Tone of Voice",
        "type": "select",
        "options": [
          "Professional",
          "Casual",
          "Friendly",
          "Formal",
          "Persuasive"
        ],
        "required": false
      },
      {
        "name": "wordCount",
        "label": "Word Count",
        "type": "number",
        "placeholder": "500",
        "required": false
      }
    ],
    "output": "Title; thesis in one sentence; the section in academic style with topic sentences; \"Sources to find\" listing the kind of source each claim needs. Never invent a citation, author or study.",
    "variations": 1
  },
  {
    "slug": "ad-audit-tool",
    "name": "Ad Audit Tool",
    "badge": "Audit",
    "badgeColor": "#38a169",
    "description": "Reviews the Google ads you paste and rewrites the weak ones.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "performance",
        "name": "Performance",
        "icon": "\u26a1"
      },
      {
        "id": "budget",
        "name": "Budget",
        "icon": "\ud83d\udcb0"
      },
      {
        "id": "recommendations",
        "name": "Fixes",
        "icon": "\ud83d\udd27"
      }
    ],
    "tips": [
      {
        "title": "Include All Variants",
        "desc": "Audit all active ad variations, not just top performers."
      },
      {
        "title": "Check Extensions",
        "desc": "Missing sitelinks or callouts can hurt Ad Rank by 15-20%."
      },
      {
        "title": "Review Disapprovals",
        "desc": "Fix policy violations immediately to avoid account suspensions."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Ads to review",
        "type": "textarea",
        "placeholder": "Paste each ad: headlines, descriptions and, if you have them, clicks, CTR and conversions.",
        "required": true
      },
      {
        "name": "focus",
        "label": "Audit Focus",
        "type": "select",
        "options": [
          "Ad Copy Quality",
          "Policy Compliance",
          "Extension Coverage",
          "Performance Analysis",
          "Full Audit"
        ],
        "required": false
      },
      {
        "name": "industry",
        "label": "Industry",
        "type": "text",
        "placeholder": "e.g. ecommerce, SaaS, healthcare",
        "required": false
      }
    ],
    "output": "\"Verdict\" in two lines; a table with one row per ad (ad, main problem, fix, priority High/Medium/Low); a rewritten version of the two weakest ads with headlines up to 30 characters and descriptions up to 90; policy risks found in the wording.",
    "variations": 1
  },
  {
    "slug": "ad-copy-analyzer",
    "name": "Ad Copy Analyzer",
    "badge": "Advertising",
    "badgeColor": "#e53e3e",
    "description": "Scores your ad copy line by line and gives you a stronger version.",
    "heroVideo": "/media/videos/AI%20Shortcut%2030KMonth%20Passive%20System%20-%20AI%20Shortcut%2030KMonth%20Passi.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "sentiment",
        "name": "Sentiment",
        "icon": "\ud83e\udde0"
      },
      {
        "id": "scoring",
        "name": "Scoring",
        "icon": "\u2b50"
      },
      {
        "id": "improve",
        "name": "Improve",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Be Detailed",
        "desc": "Provide specific information for accurate Ad Copy Analyzer results."
      },
      {
        "title": "Set Clear Goals",
        "desc": "Define what success looks like for your task."
      },
      {
        "title": "Iterate Results",
        "desc": "Refine your input based on initial output."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your ad copy",
        "type": "textarea",
        "placeholder": "Paste the ad, and say who it is for and where it runs (e.g. Facebook feed, women 30-45).",
        "required": true
      }
    ],
    "output": "\"What works\"; \"What holds it back\", quoting the exact words; a table for hook, clarity, benefit, proof and call to action with a 1-5 mark and the reason; the improved ad ready to paste.",
    "variations": 1
  },
  {
    "slug": "ad-copy-sentiment-analyzer",
    "name": "Ad Copy Sentiment Analyzer",
    "badge": "Advertising",
    "badgeColor": "#e53e3e",
    "description": "Shows how your ad copy feels to a reader and how to change that feeling.",
    "heroVideo": "/media/videos/Ai%20Business%20Video%20%281%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "emotions",
        "name": "Emotions",
        "icon": "\ud83c\udfad"
      },
      {
        "id": "tone",
        "name": "Tone",
        "icon": "\ud83c\udf99\ufe0f"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\udca1"
      }
    ],
    "tips": [
      {
        "title": "Be Detailed",
        "desc": "Provide specific information for accurate Ad Copy Sentiment Analyzer results."
      },
      {
        "title": "Set Clear Goals",
        "desc": "Define what success looks like for your task."
      },
      {
        "title": "Iterate Results",
        "desc": "Refine your input based on initial output."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your ad copy",
        "type": "textarea",
        "placeholder": "Paste the ad and the feeling you want, e.g. calm trust for a dental clinic.",
        "required": true
      }
    ],
    "output": "Overall feeling in one line; a table of phrase, feeling it gives and keep or change; words that may put people off; two rewrites, each labelled with the feeling it aims for.",
    "variations": 1
  },
  {
    "slug": "ad-fatigue-detector",
    "name": "Ad Fatigue Detector",
    "badge": "Advertising",
    "badgeColor": "#e53e3e",
    "description": "Tells you if an ad is worn out, from the numbers you paste.",
    "heroVideo": "/media/videos/Ai%20Business%20Video%20%282%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "frequency",
        "name": "Frequency",
        "icon": "\ud83d\udd04"
      },
      {
        "id": "creative",
        "name": "Creative",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "refresh",
        "name": "Refresh",
        "icon": "\u267b\ufe0f"
      }
    ],
    "tips": [
      {
        "title": "Be Detailed",
        "desc": "Provide specific information for accurate Ad Fatigue Detector results."
      },
      {
        "title": "Set Clear Goals",
        "desc": "Define what success looks like for your task."
      },
      {
        "title": "Iterate Results",
        "desc": "Refine your input based on initial output."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Ad results over time",
        "type": "textarea",
        "placeholder": "e.g. Week 1: CTR 2.1%, frequency 1.4, CPC $0.80. Week 4: CTR 0.9%, frequency 4.6, CPC $1.70.",
        "required": true
      }
    ],
    "output": "Verdict: Fresh, Tiring or Worn out; a table of each number with first value, latest value and change in percent, worked out only from the input; what to do today; three new hooks that keep the same offer.",
    "variations": 1
  },
  {
    "slug": "ad-group-audit",
    "name": "Ad Group Audit",
    "badge": "Audit",
    "badgeColor": "#38a169",
    "description": "Checks whether your ad groups are tight and shows how to split them.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "analysis",
        "name": "Analysis",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "scoring",
        "name": "Scoring",
        "icon": "\u2b50"
      },
      {
        "id": "recommendations",
        "name": "Fixes",
        "icon": "\ud83d\udd27"
      }
    ],
    "tips": [
      {
        "title": "Max 15 Keywords",
        "desc": "Ad groups with 15+ keywords often have poor ad relevance."
      },
      {
        "title": "One Theme Per Group",
        "desc": "Each ad group should target a single keyword theme."
      },
      {
        "title": "Check Search Terms",
        "desc": "Broad match keywords often trigger irrelevant queries in loose groups."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Ad groups and keywords",
        "type": "textarea",
        "placeholder": "e.g. Ad group \"Shoes\": running shoes, leather boots, kids sandals, buy shoes online.",
        "required": true
      },
      {
        "name": "metric",
        "label": "Primary Concern",
        "type": "select",
        "options": [
          "Too Many Keywords Per Group",
          "Low Quality Scores",
          "Poor Ad Relevance",
          "Keyword Overlap",
          "Full Structure Audit"
        ],
        "required": false
      },
      {
        "name": "adGroups",
        "label": "Number of Ad Groups",
        "type": "number",
        "placeholder": "50",
        "required": false
      }
    ],
    "output": "Verdict; a table of ad group, problem and action; the new structure as ad group names with their keywords; one ad headline idea per new group up to 30 characters.",
    "variations": 1
  },
  {
    "slug": "ad-intelligence-software",
    "name": "Ad Intelligence Software",
    "badge": "Analytics",
    "badgeColor": "#805ad5",
    "description": "Breaks down competitor ads you paste and finds your opening.",
    "heroVideo": "/media/videos/Ai%20Business%20Video%20%284%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "metrics",
        "name": "Metrics",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "insights",
        "name": "Insights",
        "icon": "\ud83d\udca1"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "Be Detailed",
        "desc": "Provide specific information for accurate Ad Intelligence Software results."
      },
      {
        "title": "Set Clear Goals",
        "desc": "Define what success looks like for your task."
      },
      {
        "title": "Iterate Results",
        "desc": "Refine your input based on initial output."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Competitor ads",
        "type": "textarea",
        "placeholder": "Paste 2-5 competitor ads and say what you sell.",
        "required": true
      }
    ],
    "output": "A table of ad, promise, audience, offer and call to action; patterns they share; what none of them say; three ad angles for the user that fill that gap, each with a headline and first line.",
    "variations": 1
  },
  {
    "slug": "ad-testing-tools",
    "name": "Ad Testing Tools",
    "badge": "Advertising",
    "badgeColor": "#e53e3e",
    "description": "Plans your next ad test: what to change, how long, how to judge it.",
    "heroVideo": "/media/videos/Ai%20Business%20Video%20%285%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "configure",
        "name": "Configure",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "generate",
        "name": "Generate",
        "icon": "\u26a1"
      },
      {
        "id": "results",
        "name": "Results",
        "icon": "\ud83d\udccb"
      }
    ],
    "tips": [
      {
        "title": "Be Detailed",
        "desc": "Provide specific information for accurate Ad Testing Tools results."
      },
      {
        "title": "Set Clear Goals",
        "desc": "Define what success looks like for your task."
      },
      {
        "title": "Iterate Results",
        "desc": "Refine your input based on initial output."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "What you want to test",
        "type": "textarea",
        "placeholder": "e.g. Facebook ad for a yoga class, CTR 1.1%, $20 a day. Want more sign-ups.",
        "required": true
      }
    ],
    "output": "Hypothesis in one sentence; the one thing to change; control and variant written in full; what to measure; when to stop and how to call a winner; what to test after this.",
    "variations": 1
  },
  {
    "slug": "ads-launcher",
    "name": "Ads Launcher",
    "badge": "Advertising",
    "badgeColor": "#e53e3e",
    "description": "Gives you a complete ad to paste into Ads Manager, with a launch checklist.",
    "heroVideo": "/media/videos/Ai%20Business%20Video.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "configure",
        "name": "Configure",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "generate",
        "name": "Generate",
        "icon": "\u26a1"
      },
      {
        "id": "results",
        "name": "Results",
        "icon": "\ud83d\udccb"
      }
    ],
    "tips": [
      {
        "title": "Be Detailed",
        "desc": "Provide specific information for accurate Ads Launcher results."
      },
      {
        "title": "Set Clear Goals",
        "desc": "Define what success looks like for your task."
      },
      {
        "title": "Iterate Results",
        "desc": "Refine your input based on initial output."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "What you are launching",
        "type": "textarea",
        "placeholder": "e.g. 20% off first facial at our Austin salon, until Friday, $15 a day.",
        "required": true
      }
    ],
    "output": "Campaign objective; audience; budget; three ads, each with primary text up to 125 characters, headline up to 40 and button; a launch checklist in order.",
    "variations": 1,
    "picture": true
  },
  {
    "slug": "ads-rotation-agent",
    "name": "Ads Rotation Agent",
    "badge": "AI Agent",
    "badgeColor": "#0075ff",
    "description": "Plans which ads to run, rest and replace.",
    "heroVideo": "/media/videos/Boost%20Chat%20Widget%20Performance%20with%20Smart%20chatbot%20app%20Automation%20%281%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "configure",
        "name": "Configure",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "execute",
        "name": "Execute",
        "icon": "\u26a1"
      },
      {
        "id": "results",
        "name": "Results",
        "icon": "\ud83d\udccb"
      }
    ],
    "tips": [
      {
        "title": "Define the Task",
        "desc": "Be specific about what the AI should accomplish."
      },
      {
        "title": "Set Parameters",
        "desc": "Include constraints, limits, and success criteria."
      },
      {
        "title": "Provide Context",
        "desc": "Share background data for more accurate results."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your ads and results",
        "type": "textarea",
        "placeholder": "List each ad with spend, CTR and conversions.",
        "required": true
      }
    ],
    "output": "A table of ad and decision (keep, rest, replace) with the reason from its numbers; a four-week rotation plan; two replacement ads in full for the weakest one.",
    "variations": 1
  },
  {
    "slug": "advanced-ad-analyzer",
    "name": "Advanced Ad Analyzer",
    "badge": "Advertising",
    "badgeColor": "#e53e3e",
    "description": "Deep review of one ad: message, audience fit, offer and next test.",
    "heroVideo": "/media/videos/Boost%20Chat%20Widget%20Performance%20with%20Smart%20chatbot%20app%20Automation%20%282%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "configure",
        "name": "Configure",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "generate",
        "name": "Generate",
        "icon": "\u26a1"
      },
      {
        "id": "results",
        "name": "Results",
        "icon": "\ud83d\udccb"
      }
    ],
    "tips": [
      {
        "title": "Be Detailed",
        "desc": "Provide specific information for accurate Advanced Ad Analyzer results."
      },
      {
        "title": "Set Clear Goals",
        "desc": "Define what success looks like for your task."
      },
      {
        "title": "Iterate Results",
        "desc": "Refine your input based on initial output."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "The ad and its results",
        "type": "textarea",
        "placeholder": "Paste the ad text, describe the image, and add spend, clicks, CTR and sales if you have them.",
        "required": true
      }
    ],
    "output": "Verdict; message, audience fit, offer and call to action each with one finding and one fix; the biggest leak in the numbers given; the improved ad; the next test.",
    "variations": 1
  },
  {
    "slug": "affiliate-marketing-copy",
    "name": "Affiliate Marketing Copy",
    "badge": "Marketing",
    "badgeColor": "#ed64a6",
    "description": "Writes honest affiliate copy that earns the click.",
    "heroVideo": "/media/videos/Boost%20Chat%20Widget%20Performance%20with%20Smart%20chatbot%20app%20Automation%20%283%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Be Detailed",
        "desc": "Provide specific information for accurate Affiliate Marketing Copy results."
      },
      {
        "title": "Set Clear Goals",
        "desc": "Define what success looks like for your task."
      },
      {
        "title": "Iterate Results",
        "desc": "Refine your input based on initial output."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Product and audience",
        "type": "textarea",
        "placeholder": "e.g. A $49 standing desk converter, for people with back pain who work at home.",
        "required": true
      }
    ],
    "output": "Headline; short review-style copy covering who it is for, what it does well and one honest limit; call to action; a one-line affiliate disclosure. Do not claim personal use unless the user said so.",
    "variations": 3
  },
  {
    "slug": "ai-ad-management-tools",
    "name": "AI Ad Management Tools",
    "badge": "AI Agent",
    "badgeColor": "#0075ff",
    "description": "Turns your ad account notes into a weekly management plan.",
    "heroVideo": "/media/videos/Boost%20Chat%20Widget%20Performance%20with%20Smart%20chatbot%20app%20Automation%20%284%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "configure",
        "name": "Configure",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "execute",
        "name": "Execute",
        "icon": "\u26a1"
      },
      {
        "id": "results",
        "name": "Results",
        "icon": "\ud83d\udccb"
      }
    ],
    "tips": [
      {
        "title": "Define the Task",
        "desc": "Be specific about what the AI should accomplish."
      },
      {
        "title": "Set Parameters",
        "desc": "Include constraints, limits, and success criteria."
      },
      {
        "title": "Provide Context",
        "desc": "Share background data for more accurate results."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your account today",
        "type": "textarea",
        "placeholder": "e.g. 4 Google campaigns, $3,000 a month, CPA $42, target $30, no time to check daily.",
        "required": true
      }
    ],
    "output": "What to fix first and why; a weekly checklist by day; rules to set up written as IF and THEN; what to report each week.",
    "variations": 1
  },
  {
    "slug": "ai-ads-generator",
    "name": "AI Ads Generator",
    "badge": "AI Agent",
    "badgeColor": "#0075ff",
    "description": "Writes ready-to-run ads for your product.",
    "heroVideo": "/media/videos/Boost%20Chat%20Widget%20Performance%20with%20Smart%20chatbot%20app%20Automation.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Define the Task",
        "desc": "Be specific about what the AI should accomplish."
      },
      {
        "title": "Set Parameters",
        "desc": "Include constraints, limits, and success criteria."
      },
      {
        "title": "Provide Context",
        "desc": "Share background data for more accurate results."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Product and offer",
        "type": "textarea",
        "placeholder": "e.g. Handmade soy candles, $24, free shipping over $50, for gift buyers.",
        "required": true
      }
    ],
    "output": "One complete ad: angle name, primary text, headline up to 40 characters, description up to 30, button, and the image or video to show in one sentence. Each variation must use a different angle.",
    "variations": 3,
    "picture": true
  },
  {
    "slug": "ai-advertising-suite",
    "name": "AI Advertising Suite",
    "badge": "AI Agent",
    "badgeColor": "#0075ff",
    "description": "Builds a small campaign across channels from one brief.",
    "heroVideo": "/media/videos/Campaign%20Improvement%20Breakdown.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "configure",
        "name": "Configure",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "execute",
        "name": "Execute",
        "icon": "\u26a1"
      },
      {
        "id": "results",
        "name": "Results",
        "icon": "\ud83d\udccb"
      }
    ],
    "tips": [
      {
        "title": "Define the Task",
        "desc": "Be specific about what the AI should accomplish."
      },
      {
        "title": "Set Parameters",
        "desc": "Include constraints, limits, and success criteria."
      },
      {
        "title": "Provide Context",
        "desc": "Share background data for more accurate results."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Campaign brief",
        "type": "textarea",
        "placeholder": "e.g. Launching a dog-walking service in Denver, $500 a month, want 20 clients.",
        "required": true
      }
    ],
    "output": "Main message; a table of channel, role, budget share and why; one finished ad per channel; what to check after seven days.",
    "variations": 1
  },
  {
    "slug": "ai-campaign-manager",
    "name": "AI Campaign Manager",
    "badge": "Campaign",
    "badgeColor": "#dd6b20",
    "description": "Plans bids, budget and ads for a Google campaign from your goal and results.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "setup",
        "name": "Setup",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "monitor",
        "name": "Monitor",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Set Clear KPIs",
        "desc": "Define target CPA, ROAS, or conversion volume before automation."
      },
      {
        "title": "Allow Learning Time",
        "desc": "Give AI 2-4 weeks of data before evaluating results."
      },
      {
        "title": "Set Guardrails",
        "desc": "Define max CPA and min ROAS limits to prevent overspend."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Campaign Goals",
        "type": "textarea",
        "placeholder": "e.g. Search campaign for a plumber, 30 leads a month, CPA $55, want $40.",
        "required": true
      },
      {
        "name": "campaignType",
        "label": "Campaign Type",
        "type": "select",
        "options": [
          "Search",
          "Shopping",
          "Display",
          "Performance Max",
          "All Types"
        ],
        "required": true
      },
      {
        "name": "targetCpa",
        "label": "Target CPA ($)",
        "type": "number",
        "placeholder": "30",
        "required": false
      },
      {
        "name": "budget",
        "label": "Monthly Budget ($)",
        "type": "number",
        "placeholder": "5000",
        "required": false
      }
    ],
    "output": "Diagnosis; campaign settings to use; bid and budget changes with amounts worked out from the input; three headlines and two descriptions inside Google limits; what to check in 7 and 14 days.",
    "variations": 1
  },
  {
    "slug": "ai-creative-director",
    "name": "AI Creative Director",
    "badge": "Creative",
    "badgeColor": "#9f7aea",
    "description": "Writes a creative brief your designer can work from today.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "create",
        "name": "Create",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "library",
        "name": "Library",
        "icon": "\ud83d\udcc2"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\u2728"
      }
    ],
    "tips": [
      {
        "title": "Define brand guidelines",
        "desc": "Upload your brand colors, fonts, and tone of voice so AI can maintain consistency across all creatives."
      },
      {
        "title": "Set campaign themes",
        "desc": "Provide 2-3 campaign themes and let AI generate creative concepts for each direction."
      },
      {
        "title": "Review and iterate",
        "desc": "Use AI suggestions as starting points, then refine based on your brand knowledge and audience insights."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Brand & Campaign Brief",
        "type": "textarea",
        "placeholder": "e.g. Organic baby food, warm and calm look, new parents, goal is first orders.",
        "required": true
      },
      {
        "name": "platform",
        "label": "Ad Platform",
        "type": "select",
        "options": [
          "Facebook Feed",
          "Instagram Stories",
          "Instagram Reels",
          "Facebook + Instagram",
          "All Meta Placements"
        ]
      },
      {
        "name": "style",
        "label": "Creative Style",
        "type": "select",
        "options": [
          "Lifestyle Photography",
          "Product-Focused",
          "User-Generated Content",
          "Bold Typography",
          "Minimal & Clean",
          "Video-First"
        ]
      }
    ],
    "output": "Big idea in one line; audience insight; tone; three concepts, each with visual, headline and text on image; do and do not list; formats and sizes to make.",
    "variations": 1,
    "picture": true
  },
  {
    "slug": "ai-media-buyer",
    "name": "AI Media Buyer",
    "badge": "AI Agent",
    "badgeColor": "#0075ff",
    "description": "Plans where to put your ad money and when to move it.",
    "heroVideo": "/media/videos/Custom%20ChatGPT%20Chatbots%20for%20Businesses%20%282%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "configure",
        "name": "Configure",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "execute",
        "name": "Execute",
        "icon": "\u26a1"
      },
      {
        "id": "results",
        "name": "Results",
        "icon": "\ud83d\udccb"
      }
    ],
    "tips": [
      {
        "title": "Define the Task",
        "desc": "Be specific about what the AI should accomplish."
      },
      {
        "title": "Set Parameters",
        "desc": "Include constraints, limits, and success criteria."
      },
      {
        "title": "Provide Context",
        "desc": "Share background data for more accurate results."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Budget, goal and past results",
        "type": "textarea",
        "placeholder": "e.g. $2,000 a month, online course at $99, Facebook CPA $35, Google not tried.",
        "required": true
      }
    ],
    "output": "A table of channel, monthly amount and reason that adds up to the budget given; test phase and scale phase; rules for moving money; the numbers that decide it.",
    "variations": 1
  },
  {
    "slug": "ai-paid-social-manager",
    "name": "AI Paid Social Manager",
    "badge": "Social Media",
    "badgeColor": "#e53e8c",
    "description": "Plans paid social across platforms with ads for each one.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "create",
        "name": "Create",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "schedule",
        "name": "Schedule",
        "icon": "\ud83d\udcc5"
      },
      {
        "id": "analytics",
        "name": "Analytics",
        "icon": "\ud83d\udcc8"
      }
    ],
    "tips": [
      {
        "title": "Unify cross-platform",
        "desc": "Manage campaigns across all social platforms from one dashboard to maintain consistent messaging and budgets."
      },
      {
        "title": "Let AI allocate budget",
        "desc": "AI distributes spend to the best-performing platform and audience combinations in real-time."
      },
      {
        "title": "Test platform-native formats",
        "desc": "Each platform has unique ad formats \u2014 Reels on Instagram, Stories on Facebook, Spark Ads on TikTok."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Campaign Brief",
        "type": "textarea",
        "placeholder": "e.g. New protein bar, gym-goers 20-35, $1,500 a month, Instagram and TikTok.",
        "required": true
      },
      {
        "name": "platforms",
        "label": "Platforms",
        "type": "select",
        "options": [
          "Instagram Only",
          "Instagram + Facebook",
          "All Meta Platforms",
          "Instagram + TikTok",
          "All Platforms"
        ]
      },
      {
        "name": "monthlyBudget",
        "label": "Monthly Budget ($)",
        "type": "number",
        "placeholder": "3000"
      }
    ],
    "output": "A table of platform, audience, budget and format; one finished ad per platform in that platform's style; a two-week posting and checking plan.",
    "variations": 1
  },
  {
    "slug": "ai-performance-marketer",
    "name": "AI Performance Marketer",
    "badge": "AI Agent",
    "badgeColor": "#0075ff",
    "description": "Finds the weakest step in your funnel and tells you what to do.",
    "heroVideo": "/media/videos/Digital%20Marketing%20Tips%20for%20Beginners%20Social%20Media%20Growth%20Strateg%20%281%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "metrics",
        "name": "Metrics",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "insights",
        "name": "Insights",
        "icon": "\ud83d\udca1"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "Specify Time Range",
        "desc": "Define the date range for your analysis period."
      },
      {
        "title": "List Key Metrics",
        "desc": "Name the KPIs you care about most."
      },
      {
        "title": "Include Benchmarks",
        "desc": "Add industry benchmarks for comparison context."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your funnel numbers",
        "type": "textarea",
        "placeholder": "e.g. 10,000 visits, 300 add to cart, 60 orders, $4,000 spend, $65 average order.",
        "required": true
      }
    ],
    "output": "Rates for each step, worked out from the input with the sum shown; the weakest step; three fixes ordered by effect and effort; what the result would be if that step improved, shown as a clearly labelled estimate.",
    "variations": 1
  },
  {
    "slug": "ai-task-prioritizer",
    "name": "AI Task Prioritizer",
    "badge": "AI Agent",
    "badgeColor": "#0075ff",
    "description": "Sorts your to-do list by impact and effort.",
    "heroVideo": "/media/videos/Digital%20Marketing%20Tips%20for%20Beginners%20Social%20Media%20Growth%20Strateg%20%2810%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "configure",
        "name": "Configure",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "execute",
        "name": "Execute",
        "icon": "\u26a1"
      },
      {
        "id": "results",
        "name": "Results",
        "icon": "\ud83d\udccb"
      }
    ],
    "tips": [
      {
        "title": "Define the Task",
        "desc": "Be specific about what the AI should accomplish."
      },
      {
        "title": "Set Parameters",
        "desc": "Include constraints, limits, and success criteria."
      },
      {
        "title": "Provide Context",
        "desc": "Share background data for more accurate results."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your tasks and deadline",
        "type": "textarea",
        "placeholder": "Paste your list, one task per line, and say your main goal this week.",
        "required": true
      }
    ],
    "output": "\"Do first\", \"Plan\", \"Hand over\" and \"Drop\" lists, each task with a short reason; a plan for today with no more than three main tasks.",
    "variations": 1
  },
  {
    "slug": "api-documentation-generator",
    "name": "API Documentation Generator",
    "badge": "Developer",
    "badgeColor": "#a0aec0",
    "description": "Turns an endpoint or code into clear API docs.",
    "heroVideo": "/media/videos/Digital%20Marketing%20Tips%20for%20Beginners%20Social%20Media%20Growth%20Strateg%20%2811%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Paste Your Code",
        "desc": "Include the actual code for accurate documentation."
      },
      {
        "title": "Specify Language",
        "desc": "Name the programming language used."
      },
      {
        "title": "Define Audience",
        "desc": "Is this for developers, users, or both?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Endpoint or code",
        "type": "textarea",
        "placeholder": "Paste the route, parameters and an example response.",
        "required": true
      }
    ],
    "output": "Endpoint and purpose; a parameter table with name, type, required and meaning; example request; example response; errors. Mark anything not in the input as \"not given\".",
    "variations": 1
  },
  {
    "slug": "article-generator",
    "name": "Article Generator",
    "badge": "Content Writing",
    "badgeColor": "#01b574",
    "description": "Writes a full article ready to edit and publish.",
    "heroVideo": "/media/videos/Digital%20Marketing%20Tips%20for%20Beginners%20Social%20Media%20Growth%20Strateg%20%2812%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Define Your Topic",
        "desc": "Be specific about the subject for focused content."
      },
      {
        "title": "Set Target Length",
        "desc": "Specify word count for appropriate depth."
      },
      {
        "title": "Know Your Reader",
        "desc": "Describe your audience for the right tone and level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Topic, reader and angle",
        "type": "textarea",
        "placeholder": "e.g. How small cafes can keep staff longer. For owners. Practical, no theory.",
        "required": true
      },
      {
        "name": "tone",
        "label": "Tone of Voice",
        "type": "select",
        "options": [
          "Professional",
          "Casual",
          "Friendly",
          "Formal",
          "Persuasive"
        ],
        "required": false
      },
      {
        "name": "wordCount",
        "label": "Word Count",
        "type": "number",
        "placeholder": "500",
        "required": false
      }
    ],
    "output": "Title; a short opening that names the reader's problem; sections with headings and concrete steps; a closing with one action. No invented figures or quotes.",
    "variations": 1
  },
  {
    "slug": "article-rewriter",
    "name": "Article Rewriter",
    "badge": "Content Writing",
    "badgeColor": "#01b574",
    "description": "Rewrites your article in fresh words and keeps the meaning.",
    "heroVideo": "/media/videos/Digital%20Marketing%20Tips%20for%20Beginners%20Social%20Media%20Growth%20Strateg%20%282%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Define Your Topic",
        "desc": "Be specific about the subject for focused content."
      },
      {
        "title": "Set Target Length",
        "desc": "Specify word count for appropriate depth."
      },
      {
        "title": "Know Your Reader",
        "desc": "Describe your audience for the right tone and level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your article",
        "type": "textarea",
        "placeholder": "Paste the article, and say what should change: clearer, shorter, friendlier.",
        "required": true
      },
      {
        "name": "tone",
        "label": "Tone of Voice",
        "type": "select",
        "options": [
          "Professional",
          "Casual",
          "Friendly",
          "Formal",
          "Persuasive"
        ],
        "required": false
      },
      {
        "name": "wordCount",
        "label": "Word Count",
        "type": "number",
        "placeholder": "500",
        "required": false
      }
    ],
    "output": "The rewritten article only, with the same facts, names and numbers; then \"What changed\" in three bullets.",
    "variations": 1
  },
  {
    "slug": "article-summarizer",
    "name": "Article Summarizer",
    "badge": "Content Writing",
    "badgeColor": "#01b574",
    "description": "Shortens a long text to what matters.",
    "heroVideo": "/media/videos/Digital%20Marketing%20Tips%20for%20Beginners%20Social%20Media%20Growth%20Strateg%20%283%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Define Your Topic",
        "desc": "Be specific about the subject for focused content."
      },
      {
        "title": "Set Target Length",
        "desc": "Specify word count for appropriate depth."
      },
      {
        "title": "Know Your Reader",
        "desc": "Describe your audience for the right tone and level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Text to summarize",
        "type": "textarea",
        "placeholder": "Paste the article or report here.",
        "required": true
      },
      {
        "name": "tone",
        "label": "Tone of Voice",
        "type": "select",
        "options": [
          "Professional",
          "Casual",
          "Friendly",
          "Formal",
          "Persuasive"
        ],
        "required": false
      },
      {
        "name": "wordCount",
        "label": "Word Count",
        "type": "number",
        "placeholder": "500",
        "required": false
      }
    ],
    "output": "Summary in two sentences; key points as bullets; figures and dates mentioned; anything the text leaves open.",
    "variations": 1
  },
  {
    "slug": "audience-optimization-tool",
    "name": "Audience Optimization Tool",
    "badge": "PPC Optimization",
    "badgeColor": "#FBBC05",
    "description": "Improves your Google Ads audiences from your setup and results.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "performance",
        "name": "Performance",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\udd27"
      }
    ],
    "tips": [
      {
        "title": "Layer Audiences",
        "desc": "Combine in-market + demographics for precise targeting."
      },
      {
        "title": "Use Observation Mode First",
        "desc": "Add audiences in observation mode to gather data before targeting."
      },
      {
        "title": "Exclude Low-Value Segments",
        "desc": "Negative audience segments can cut wasted spend by 20-30%."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Audience Strategy",
        "type": "textarea",
        "placeholder": "e.g. In-market \"Home renovation\": 400 clicks, 6 leads. Remarketing: 90 clicks, 9 leads.",
        "required": true
      },
      {
        "name": "audienceType",
        "label": "Audience Type",
        "type": "select",
        "options": [
          "In-Market",
          "Affinity",
          "Custom Segments",
          "Remarketing",
          "Similar Audiences",
          "All Types"
        ],
        "required": true
      },
      {
        "name": "goal",
        "label": "Goal",
        "type": "select",
        "options": [
          "Find New Audiences",
          "Optimize Existing",
          "Reduce Wasted Spend",
          "Scale Winners"
        ],
        "required": false
      }
    ],
    "output": "A table of audience, result and decision (raise, keep, lower, exclude); audiences to add with the reason; observation or targeting advice for each; next step.",
    "variations": 1
  },
  {
    "slug": "auto-scaling-budget-tool",
    "name": "Auto Scaling Budget Tool",
    "badge": "Budget",
    "badgeColor": "#48bb78",
    "description": "Writes safe rules for raising and cutting budgets.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "allocation",
        "name": "Allocation",
        "icon": "\ud83d\udcb0"
      },
      {
        "id": "forecast",
        "name": "Forecast",
        "icon": "\ud83d\udd2e"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\udcb5"
      }
    ],
    "tips": [
      {
        "title": "Scale Gradually",
        "desc": "Increase budgets by 15-20% at a time to maintain performance."
      },
      {
        "title": "Wait 7 Days Between Changes",
        "desc": "Allow Smart Bidding to adjust to new budget levels."
      },
      {
        "title": "Set Max Limits",
        "desc": "Always cap maximum daily budget to prevent runaway spend."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Scaling Strategy",
        "type": "textarea",
        "placeholder": "e.g. Scale campaigns with ROAS over 4, never above $200 a day, stop if CPA is over $35.",
        "required": true
      },
      {
        "name": "scaleType",
        "label": "Scaling Direction",
        "type": "select",
        "options": [
          "Scale Up Winners",
          "Scale Down Losers",
          "Both",
          "Redistribute Budget"
        ],
        "required": true
      },
      {
        "name": "maxIncrease",
        "label": "Max Budget Increase (%)",
        "type": "number",
        "placeholder": "20",
        "required": false
      }
    ],
    "output": "A table of rules with condition, action, limit and how often; a worked example using the numbers given; a safety stop; where to set the rules up in Google Ads.",
    "variations": 1
  },
  {
    "slug": "automated-ad-launch-tool",
    "name": "Automated Ad Launch Tool",
    "badge": "Advertising",
    "badgeColor": "#e53e3e",
    "description": "Prepares a batch of ads so you can launch in one sitting.",
    "heroVideo": "/media/videos/Digital%20Marketing%20Tips%20for%20Beginners%20Social%20Media%20Growth%20Strateg%20%286%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "configure",
        "name": "Configure",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "generate",
        "name": "Generate",
        "icon": "\u26a1"
      },
      {
        "id": "results",
        "name": "Results",
        "icon": "\ud83d\udccb"
      }
    ],
    "tips": [
      {
        "title": "Be Detailed",
        "desc": "Provide specific information for accurate Automated Ad Launch Tool results."
      },
      {
        "title": "Set Clear Goals",
        "desc": "Define what success looks like for your task."
      },
      {
        "title": "Iterate Results",
        "desc": "Refine your input based on initial output."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Product, offer and audiences",
        "type": "textarea",
        "placeholder": "e.g. Online yoga pass, $15 a month, for new mums and for office workers.",
        "required": true
      }
    ],
    "output": "A naming pattern; a table of ad name, audience, headline, primary text and button for six ads; the upload order; checks before pressing publish.",
    "variations": 1
  },
  {
    "slug": "autonomous-marketing-manager",
    "name": "Autonomous Marketing Manager",
    "badge": "AI Agent",
    "badgeColor": "#0075ff",
    "description": "Gives you a 30-day marketing plan you can follow alone.",
    "heroVideo": "/media/videos/Digital%20Marketing%20Tips%20for%20Beginners%20Social%20Media%20Growth%20Strateg%20%288%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "competitors",
        "name": "Competitors",
        "icon": "\ud83c\udfc6"
      },
      {
        "id": "trends",
        "name": "Trends",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "strategy",
        "name": "Strategy",
        "icon": "\ud83e\udde0"
      }
    ],
    "tips": [
      {
        "title": "Define the Task",
        "desc": "Be specific about what the AI should accomplish."
      },
      {
        "title": "Set Parameters",
        "desc": "Include constraints, limits, and success criteria."
      },
      {
        "title": "Provide Context",
        "desc": "Share background data for more accurate results."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your business and goal",
        "type": "textarea",
        "placeholder": "e.g. Home bakery in Leeds, 20 orders a month, want 50, two hours a day.",
        "required": true
      }
    ],
    "output": "Goal and the one number to watch; week-by-week plan with daily tasks that fit the time given; ready text for the first three posts or messages; when to change course.",
    "variations": 1
  },
  {
    "slug": "backlink-outreach-email-generator",
    "name": "Backlink Outreach Email Generator",
    "badge": "SEO",
    "badgeColor": "#4299e1",
    "description": "Writes a short outreach email that gets read.",
    "heroVideo": "/media/videos/Digital%20Marketing%20Tips%20for%20Beginners%20Social%20Media%20Growth%20Strateg%20%289%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "technical",
        "name": "Technical",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "content",
        "name": "Content",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "ranking",
        "name": "Rankings",
        "icon": "\ud83d\udcc8"
      }
    ],
    "tips": [
      {
        "title": "Include Target URL",
        "desc": "Provide the page URL for specific analysis."
      },
      {
        "title": "Add Keywords",
        "desc": "List your primary and secondary target keywords."
      },
      {
        "title": "Mention Competitors",
        "desc": "Name competitors for comparison insights."
      }
    ],
    "formFields": [
      {
        "name": "targetUrl",
        "label": "Target URL",
        "type": "text",
        "placeholder": "https://example.com/page",
        "required": true
      },
      {
        "name": "senderName",
        "label": "Your Name",
        "type": "text",
        "placeholder": "John Doe",
        "required": true
      },
      {
        "name": "websiteName",
        "label": "Your Website",
        "type": "text",
        "placeholder": "https://yoursite.com",
        "required": true
      },
      {
        "name": "tone",
        "label": "Tone",
        "type": "select",
        "options": [
          "Professional",
          "Friendly",
          "Casual"
        ],
        "required": false
      }
    ],
    "output": "Subject line; an email under 120 words that names the page, says what is useful to their readers and asks for one thing; a follow-up under 50 words. Do not pretend to have read something the user did not describe.",
    "variations": 3
  },
  {
    "slug": "bid-optimization-engine",
    "name": "Bid Optimization Engine",
    "badge": "Budget",
    "badgeColor": "#48bb78",
    "description": "Suggests bid changes by keyword, device, place and time.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "analysis",
        "name": "Analysis",
        "icon": "\ud83d\udd0e"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "report",
        "name": "Report",
        "icon": "\ud83d\udccb"
      }
    ],
    "tips": [
      {
        "title": "Segment by Device",
        "desc": "Mobile and desktop often need very different bid adjustments."
      },
      {
        "title": "Use Dayparting",
        "desc": "Reduce bids during low-conversion hours to save budget."
      },
      {
        "title": "Monitor Auction Insights",
        "desc": "Know when competitors increase bids so you can respond."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Bid Strategy Details",
        "type": "textarea",
        "placeholder": "e.g. Mobile CPA $60, desktop CPA $30, evenings convert best, manual CPC.",
        "required": true
      },
      {
        "name": "strategy",
        "label": "Current Strategy",
        "type": "select",
        "options": [
          "Manual CPC",
          "Enhanced CPC",
          "Target CPA",
          "Target ROAS",
          "Maximize Conversions",
          "Maximize Clicks"
        ],
        "required": true
      },
      {
        "name": "targetCpa",
        "label": "Target CPA ($)",
        "type": "number",
        "placeholder": "25",
        "required": false
      }
    ],
    "output": "A table of segment, result, suggested change in percent and reason; the strategy to use now and when to switch; risks; when to check again.",
    "variations": 1
  },
  {
    "slug": "bid-suggestions-tool",
    "name": "Bid Suggestions Tool",
    "badge": "Budget",
    "badgeColor": "#48bb78",
    "description": "Works out a sensible max CPC for each keyword.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "analysis",
        "name": "Analysis",
        "icon": "\ud83d\udd0e"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "report",
        "name": "Report",
        "icon": "\ud83d\udccb"
      }
    ],
    "tips": [
      {
        "title": "Include Conversion Data",
        "desc": "Share conversion rates per keyword for accurate suggestions."
      },
      {
        "title": "Factor in Margins",
        "desc": "Tell us your profit margins so bids stay profitable."
      },
      {
        "title": "Test Suggestions Gradually",
        "desc": "Apply bid changes to 20% of keywords first, then expand."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Keywords & Current Bids",
        "type": "textarea",
        "placeholder": "e.g. emergency plumber: CPC $9, 120 clicks, 8 leads. Target CPA $80.",
        "required": true
      },
      {
        "name": "goal",
        "label": "Bidding Goal",
        "type": "select",
        "options": [
          "Lower CPA",
          "Higher Position",
          "More Impressions",
          "Better ROAS"
        ],
        "required": true
      },
      {
        "name": "budget",
        "label": "Daily Budget ($)",
        "type": "number",
        "placeholder": "100",
        "required": false
      }
    ],
    "output": "A table of keyword, conversion rate, highest CPC that still meets the target CPA (target CPA times conversion rate) and suggestion; keywords with too little data to judge; next step.",
    "variations": 1
  },
  {
    "slug": "blog-conclusion-writer",
    "name": "Blog Conclusion Writer",
    "badge": "Content Writing",
    "badgeColor": "#01b574",
    "description": "Writes an ending that sums up and moves the reader to act.",
    "heroVideo": "/media/videos/Facebook%20Instagram%20Ads%20Setup%20for%20Growth%20%282%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Define Your Topic",
        "desc": "Be specific about the subject for focused content."
      },
      {
        "title": "Set Target Length",
        "desc": "Specify word count for appropriate depth."
      },
      {
        "title": "Know Your Reader",
        "desc": "Describe your audience for the right tone and level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your post and the action you want",
        "type": "textarea",
        "placeholder": "Paste the post or its main points. Action: book a free call.",
        "required": true
      },
      {
        "name": "tone",
        "label": "Tone of Voice",
        "type": "select",
        "options": [
          "Professional",
          "Casual",
          "Friendly",
          "Formal",
          "Persuasive"
        ],
        "required": false
      },
      {
        "name": "wordCount",
        "label": "Word Count",
        "type": "number",
        "placeholder": "500",
        "required": false
      }
    ],
    "output": "One conclusion of 80-150 words with the main point in new words, why it matters and one call to action.",
    "variations": 3
  },
  {
    "slug": "blog-intro-writer",
    "name": "Blog Intro Writer",
    "badge": "Content Writing",
    "badgeColor": "#01b574",
    "description": "Writes an opening that makes people read on.",
    "heroVideo": "/media/videos/Facebook%20Instagram%20Ads%20Setup%20for%20Growth%20%283%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Define Your Topic",
        "desc": "Be specific about the subject for focused content."
      },
      {
        "title": "Set Target Length",
        "desc": "Specify word count for appropriate depth."
      },
      {
        "title": "Know Your Reader",
        "desc": "Describe your audience for the right tone and level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Topic and reader",
        "type": "textarea",
        "placeholder": "e.g. Why indoor plants die. For beginners who already killed two.",
        "required": true
      },
      {
        "name": "tone",
        "label": "Tone of Voice",
        "type": "select",
        "options": [
          "Professional",
          "Casual",
          "Friendly",
          "Formal",
          "Persuasive"
        ],
        "required": false
      },
      {
        "name": "wordCount",
        "label": "Word Count",
        "type": "number",
        "placeholder": "500",
        "required": false
      }
    ],
    "output": "One introduction of 60-120 words that opens with the reader's problem, promises what they will get and leads into the post. Each variation uses a different kind of opening.",
    "variations": 3
  },
  {
    "slug": "blog-outline-writer",
    "name": "Blog Outline Writer",
    "badge": "Content Writing",
    "badgeColor": "#01b574",
    "description": "Builds an outline you can write from straight away.",
    "heroVideo": "/media/videos/Facebook%20Instagram%20Ads%20Setup%20for%20Growth%20%284%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Define Your Topic",
        "desc": "Be specific about the subject for focused content."
      },
      {
        "title": "Set Target Length",
        "desc": "Specify word count for appropriate depth."
      },
      {
        "title": "Know Your Reader",
        "desc": "Describe your audience for the right tone and level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Topic, reader and goal",
        "type": "textarea",
        "placeholder": "e.g. Choosing a wedding photographer. Couples on a budget. Goal: enquiries.",
        "required": true
      },
      {
        "name": "tone",
        "label": "Tone of Voice",
        "type": "select",
        "options": [
          "Professional",
          "Casual",
          "Friendly",
          "Formal",
          "Persuasive"
        ],
        "required": false
      },
      {
        "name": "wordCount",
        "label": "Word Count",
        "type": "number",
        "placeholder": "500",
        "required": false
      }
    ],
    "output": "Working title; search question it answers; headings with two or three points under each; examples to add; call to action; suggested length per section.",
    "variations": 1
  },
  {
    "slug": "blog-post-ideas",
    "name": "Blog Post Ideas",
    "badge": "Content Writing",
    "badgeColor": "#01b574",
    "description": "Gives you blog ideas your customers would really search for.",
    "heroVideo": "/media/videos/Facebook%20Instagram%20Ads%20Setup%20for%20Growth.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Define Your Topic",
        "desc": "Be specific about the subject for focused content."
      },
      {
        "title": "Set Target Length",
        "desc": "Specify word count for appropriate depth."
      },
      {
        "title": "Know Your Reader",
        "desc": "Describe your audience for the right tone and level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Business and customers",
        "type": "textarea",
        "placeholder": "e.g. Dog groomer in Bristol, customers worry about nervous dogs.",
        "required": true
      },
      {
        "name": "tone",
        "label": "Tone of Voice",
        "type": "select",
        "options": [
          "Professional",
          "Casual",
          "Friendly",
          "Formal",
          "Persuasive"
        ],
        "required": false
      },
      {
        "name": "wordCount",
        "label": "Word Count",
        "type": "number",
        "placeholder": "500",
        "required": false
      }
    ],
    "output": "Ten ideas in a table: title, question it answers, reader stage (learning, comparing, ready to buy). Then the three to write first and why.",
    "variations": 1
  },
  {
    "slug": "blog-writer",
    "name": "Blog Writer",
    "badge": "Content Writing",
    "badgeColor": "#01b574",
    "description": "Writes a complete blog post, ready to edit and publish.",
    "heroVideo": "/media/videos/Facebook%20and%20Instagram%20ads%20setup%20for%20scalable%20growth%20conversions%20%281%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Define Your Topic",
        "desc": "Be specific about the subject for focused content."
      },
      {
        "title": "Set Target Length",
        "desc": "Specify word count for appropriate depth."
      },
      {
        "title": "Know Your Reader",
        "desc": "Describe your audience for the right tone and level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Topic, reader and key points",
        "type": "textarea",
        "placeholder": "e.g. 5 signs your boiler needs a service. Homeowners. Mention our $79 check.",
        "required": true
      },
      {
        "name": "tone",
        "label": "Tone of Voice",
        "type": "select",
        "options": [
          "Professional",
          "Casual",
          "Friendly",
          "Formal",
          "Persuasive"
        ],
        "required": false
      },
      {
        "name": "wordCount",
        "label": "Word Count",
        "type": "number",
        "placeholder": "500",
        "required": false
      }
    ],
    "output": "Title; meta description up to 155 characters; introduction; sections with headings, concrete advice and examples; conclusion with a call to action. No invented statistics.",
    "variations": 1
  },
  {
    "slug": "brand-identity-builder",
    "name": "Brand Identity Builder",
    "badge": "Branding",
    "badgeColor": "#f6ad55",
    "description": "Defines your brand: name feel, colours, fonts, voice and logo direction.",
    "heroVideo": "/media/videos/4k-meta-universe-ai-intelligent-robot-4k-2025-12-09-07-47-47-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "colors",
        "name": "Colors & Type",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "assets",
        "name": "Assets",
        "icon": "\ud83d\udcc1"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your business and the feeling you want",
        "type": "textarea",
        "placeholder": "e.g. Eco cleaning products, honest and fresh, young families.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Product/Brand Name",
        "type": "text",
        "placeholder": "Your product or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Target Market",
        "type": "text",
        "placeholder": "Who is your ideal customer?",
        "required": false
      }
    ],
    "output": "Brand idea in one line; personality in three words with meaning; colour palette with names and hex codes and where to use each; font pairing; logo directions in words; voice with example lines. Say that the logo itself must be drawn separately.",
    "variations": 1
  },
  {
    "slug": "brand-safety-monitor",
    "name": "Brand Safety Monitor",
    "badge": "Analytics",
    "badgeColor": "#805ad5",
    "description": "Checks a post or placement for risks to your brand.",
    "heroVideo": "/media/videos/Facebook%20and%20Instagram%20ads%20setup%20for%20scalable%20growth%20conversions%20%282%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "metrics",
        "name": "Metrics",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "insights",
        "name": "Insights",
        "icon": "\ud83d\udca1"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "Specify Time Range",
        "desc": "Define the date range for your analysis period."
      },
      {
        "title": "List Key Metrics",
        "desc": "Name the KPIs you care about most."
      },
      {
        "title": "Include Benchmarks",
        "desc": "Add industry benchmarks for comparison context."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Text, partner or placement to check",
        "type": "textarea",
        "placeholder": "Paste the post, or name the site or creator and what they publish.",
        "required": true
      }
    ],
    "output": "Risk level with the reason; a table of risk, where it appears and what to do; safer wording; what the user still has to check themselves. Judge only what was pasted.",
    "variations": 1
  },
  {
    "slug": "brand-voice-generator",
    "name": "Brand Voice Generator",
    "badge": "Branding",
    "badgeColor": "#f6ad55",
    "description": "Writes a voice guide that keeps every text sounding like you.",
    "heroVideo": "/media/videos/Facebook%20and%20Instagram%20ads%20setup%20for%20scalable%20growth%20conversions%20%283%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Share Brand Examples",
        "desc": "Include links to existing brand content."
      },
      {
        "title": "List Brand Values",
        "desc": "Name your core values and personality traits."
      },
      {
        "title": "Define Target Market",
        "desc": "Describe your ideal customer."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your business and a sample text",
        "type": "textarea",
        "placeholder": "e.g. Family bike shop. Paste a text you like.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Product/Brand Name",
        "type": "text",
        "placeholder": "Your product or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Target Market",
        "type": "text",
        "placeholder": "Who is your ideal customer?",
        "required": false
      }
    ],
    "output": "Voice in three traits, each with \"we say\" and \"we do not say\"; words to use and avoid; the same message written for email, Instagram and a complaint reply.",
    "variations": 1
  },
  {
    "slug": "budget-manager",
    "name": "Budget Manager",
    "badge": "Budget",
    "badgeColor": "#48bb78",
    "description": "Checks your pacing and rebalances your Google Ads budget.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "allocation",
        "name": "Allocation",
        "icon": "\ud83d\udcb0"
      },
      {
        "id": "forecast",
        "name": "Forecast",
        "icon": "\ud83d\udd2e"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\udcb5"
      }
    ],
    "tips": [
      {
        "title": "Check Pacing Daily",
        "desc": "Daily checks prevent end-of-month budget crunches."
      },
      {
        "title": "Prioritize by ROI",
        "desc": "Allocate more budget to campaigns with the highest ROAS."
      },
      {
        "title": "Account for Weekends",
        "desc": "B2B campaigns often waste budget on weekends\u2014adjust accordingly."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Budget Overview",
        "type": "textarea",
        "placeholder": "e.g. $3,000 a month, day 12, spent $1,700. Search $1,100, Display $600 with 1 lead.",
        "required": true
      },
      {
        "name": "totalBudget",
        "label": "Monthly Budget ($)",
        "type": "number",
        "placeholder": "10000",
        "required": true
      },
      {
        "name": "campaigns",
        "label": "Number of Campaigns",
        "type": "number",
        "placeholder": "10",
        "required": false
      },
      {
        "name": "issue",
        "label": "Main Issue",
        "type": "select",
        "options": [
          "Overspending",
          "Underspending",
          "Uneven Distribution",
          "No Budget Tracking"
        ],
        "required": false
      }
    ],
    "output": "Pacing worked out from the input with expected and actual spend; a table of campaign, now, suggested and reason that adds up to the monthly budget; the daily budget for the rest of the month.",
    "variations": 1
  },
  {
    "slug": "budget-performance-analyzer",
    "name": "Budget Performance Analyzer",
    "badge": "Budget",
    "badgeColor": "#48bb78",
    "description": "Finds the campaigns that waste money and those that deserve more.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "allocation",
        "name": "Allocation",
        "icon": "\ud83d\udcb0"
      },
      {
        "id": "forecast",
        "name": "Forecast",
        "icon": "\ud83d\udd2e"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\udcb5"
      }
    ],
    "tips": [
      {
        "title": "Check Limited Campaigns",
        "desc": "Campaigns 'limited by budget' may be your best performers."
      },
      {
        "title": "Find Zero-Conversion Spend",
        "desc": "Identify campaigns spending $100+ with zero conversions."
      },
      {
        "title": "Compare Period-Over-Period",
        "desc": "Month-over-month comparison reveals performance trends."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Campaign Performance Data",
        "type": "textarea",
        "placeholder": "e.g. Brand: $300, 25 conversions. Display: $800, 2 conversions.",
        "required": true
      },
      {
        "name": "period",
        "label": "Analysis Period",
        "type": "select",
        "options": [
          "Last 7 Days",
          "Last 30 Days",
          "Last 90 Days",
          "Year-to-Date"
        ],
        "required": false
      },
      {
        "name": "metric",
        "label": "Key Metric",
        "type": "select",
        "options": [
          "CPA",
          "ROAS",
          "Conversion Rate",
          "Cost Per Click",
          "Budget Utilization"
        ],
        "required": false
      }
    ],
    "output": "A table of campaign, spend, conversions, CPA and decision, sorted from worst CPA; money to move and where; one question to check before moving it.",
    "variations": 1
  },
  {
    "slug": "campaign-ab-test-manager",
    "name": "Campaign A/B Test Manager",
    "badge": "Campaign",
    "badgeColor": "#dd6b20",
    "description": "Designs a fair campaign test from start to decision.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "setup",
        "name": "Setup",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "monitor",
        "name": "Monitor",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Test One Variable",
        "desc": "Change only one thing at a time for clear, actionable results."
      },
      {
        "title": "Run for 4+ Weeks",
        "desc": "Short tests don't account for weekly performance cycles."
      },
      {
        "title": "Need 100+ Conversions",
        "desc": "Each variant needs sufficient conversions for statistical validity."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Test Plan",
        "type": "textarea",
        "placeholder": "e.g. Test Maximize conversions against target CPA $40 on a $100 a day campaign.",
        "required": true
      },
      {
        "name": "testType",
        "label": "Test Type",
        "type": "select",
        "options": [
          "Bid Strategy",
          "Ad Copy",
          "Landing Page",
          "Audience Segments",
          "Campaign Settings"
        ],
        "required": true
      },
      {
        "name": "duration",
        "label": "Test Duration",
        "type": "select",
        "options": [
          "2 Weeks",
          "4 Weeks",
          "6 Weeks",
          "8 Weeks"
        ],
        "required": false
      },
      {
        "name": "trafficSplit",
        "label": "Traffic Split",
        "type": "select",
        "options": [
          "50/50",
          "70/30",
          "80/20"
        ],
        "required": false
      }
    ],
    "output": "Hypothesis; control and test settings side by side in a table; split and length; the one number that decides; what would spoil the test; decision rule.",
    "variations": 1
  },
  {
    "slug": "campaign-audit-tool",
    "name": "Campaign Audit Tool",
    "badge": "Audit",
    "badgeColor": "#38a169",
    "description": "Audits your Google campaign setup from the details you give.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "analysis",
        "name": "Analysis",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "scoring",
        "name": "Scoring",
        "icon": "\u2b50"
      },
      {
        "id": "recommendations",
        "name": "Fixes",
        "icon": "\ud83d\udd27"
      }
    ],
    "tips": [
      {
        "title": "Check Location Targeting",
        "desc": "Ensure 'Presence' not 'Interest' targeting to avoid wasted spend."
      },
      {
        "title": "Verify Conversion Tracking",
        "desc": "Broken tracking = broken bidding. Check tags are firing."
      },
      {
        "title": "Review Network Settings",
        "desc": "Search Partners and Display expansion often waste budget."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Campaign Details",
        "type": "textarea",
        "placeholder": "e.g. 1 campaign, 1 ad group, 60 broad keywords, Display on, no conversion tracking.",
        "required": true
      },
      {
        "name": "campaignType",
        "label": "Campaign Type",
        "type": "select",
        "options": [
          "Search",
          "Display",
          "Shopping",
          "Performance Max",
          "Video",
          "All Types"
        ],
        "required": false
      },
      {
        "name": "focus",
        "label": "Audit Priority",
        "type": "select",
        "options": [
          "Settings & Targeting",
          "Bidding Strategy",
          "Budget Allocation",
          "Conversion Tracking",
          "Full Audit"
        ],
        "required": false
      }
    ],
    "output": "A table of area, finding, why it costs money, fix and priority; \"Fix today\" list of no more than five; what could not be judged from the input.",
    "variations": 1
  },
  {
    "slug": "campaign-auto-optimizer",
    "name": "Campaign Auto Optimizer",
    "badge": "Campaign",
    "badgeColor": "#dd6b20",
    "description": "Gives you this week's changes for a campaign, in order.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "setup",
        "name": "Setup",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "monitor",
        "name": "Monitor",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Define Success Metrics",
        "desc": "Set clear KPIs before enabling auto-optimization."
      },
      {
        "title": "Set Safety Limits",
        "desc": "Cap maximum bid and budget changes to prevent big swings."
      },
      {
        "title": "Review Weekly",
        "desc": "Auto-optimizer works best with human oversight weekly."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Optimization Goals",
        "type": "textarea",
        "placeholder": "e.g. CTR 2%, CPA $70, target $45, three ads, no negatives.",
        "required": true
      },
      {
        "name": "goal",
        "label": "Primary Goal",
        "type": "select",
        "options": [
          "Lower CPA",
          "Higher ROAS",
          "More Conversions",
          "Better CTR",
          "Reduce Wasted Spend"
        ],
        "required": true
      },
      {
        "name": "frequency",
        "label": "Optimization Frequency",
        "type": "select",
        "options": [
          "Daily",
          "Weekly",
          "Bi-Weekly"
        ],
        "required": false
      }
    ],
    "output": "Changes in order of effect, each with exact setting, from and to; what to leave alone; how to tell in seven days if it worked. Say that the user makes the changes.",
    "variations": 1
  },
  {
    "slug": "campaign-budget-allocator",
    "name": "Campaign Budget Allocator",
    "badge": "Campaign",
    "badgeColor": "#dd6b20",
    "description": "Splits your budget across campaigns by what they return.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "setup",
        "name": "Setup",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "monitor",
        "name": "Monitor",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Rank by Priority",
        "desc": "Mark campaigns as high/medium/low priority for smarter allocation."
      },
      {
        "title": "Factor in Conversion Lag",
        "desc": "Some campaigns convert slower\u2014don't cut budget too early."
      },
      {
        "title": "Reserve 10% for Testing",
        "desc": "Keep a portion of budget for testing new campaigns."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Campaign List",
        "type": "textarea",
        "placeholder": "e.g. Brand $20 a day, 10 sales. Generic $80 a day, 6 sales. Total $3,000 a month.",
        "required": true
      },
      {
        "name": "totalBudget",
        "label": "Total Monthly Budget ($)",
        "type": "number",
        "placeholder": "10000",
        "required": true
      },
      {
        "name": "strategy",
        "label": "Allocation Strategy",
        "type": "select",
        "options": [
          "Performance-Based",
          "Equal Distribution",
          "Priority-Weighted",
          "ROI-Optimized"
        ],
        "required": false
      }
    ],
    "output": "A table of campaign, current, new and reason that adds up to the total; the rule used; when to repeat it.",
    "variations": 1
  },
  {
    "slug": "campaign-cloner-pro",
    "name": "Campaign Cloner Pro",
    "badge": "Campaign",
    "badgeColor": "#dd6b20",
    "description": "Adapts a winning campaign to a new place, language or audience.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "setup",
        "name": "Setup",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "monitor",
        "name": "Monitor",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Adjust Bids for New Markets",
        "desc": "CPC varies by country\u2014don't copy bids directly."
      },
      {
        "title": "Localize Ad Copy",
        "desc": "Translate and culturally adapt ads for each new market."
      },
      {
        "title": "Set Separate Budgets",
        "desc": "New markets need independent budgets for proper testing."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Clone Requirements",
        "type": "textarea",
        "placeholder": "e.g. Copy our London cleaning campaign to Manchester, budget $30 a day.",
        "required": true
      },
      {
        "name": "modifications",
        "label": "What to Change",
        "type": "select",
        "options": [
          "Location Targeting",
          "Language",
          "Match Types",
          "Bid Strategy",
          "Budget",
          "All Settings"
        ],
        "required": true
      },
      {
        "name": "targetLocation",
        "label": "New Target Location",
        "type": "text",
        "placeholder": "e.g. UK, Canada, Australia",
        "required": false
      }
    ],
    "output": "What to keep and what to change in a table; new campaign and ad group names; adapted headlines and descriptions inside Google limits; local keywords; checks before launch.",
    "variations": 1
  },
  {
    "slug": "campaign-compliance-checker",
    "name": "Campaign Compliance Checker",
    "badge": "Audit",
    "badgeColor": "#38a169",
    "description": "Checks ad wording for likely policy problems.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "analysis",
        "name": "Analysis",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "scoring",
        "name": "Scoring",
        "icon": "\u2b50"
      },
      {
        "id": "recommendations",
        "name": "Fixes",
        "icon": "\ud83d\udd27"
      }
    ],
    "tips": [
      {
        "title": "Check Before Launching",
        "desc": "Pre-check saves time vs fixing disapprovals after launch."
      },
      {
        "title": "Review Landing Pages",
        "desc": "Google checks landing pages too\u2014ensure they match ad claims."
      },
      {
        "title": "Know Your Industry Rules",
        "desc": "Healthcare, finance, and legal have extra restrictions."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Campaign to Check",
        "type": "textarea",
        "placeholder": "Paste the ad and say what the page sells, e.g. weight-loss tea, \"Lose 10 kg in a week!\"",
        "required": true
      },
      {
        "name": "industry",
        "label": "Industry",
        "type": "select",
        "options": [
          "Healthcare",
          "Finance",
          "Legal",
          "Gambling",
          "Alcohol",
          "Education",
          "General"
        ],
        "required": true
      },
      {
        "name": "adType",
        "label": "Ad Type",
        "type": "select",
        "options": [
          "Search Ads",
          "Display Ads",
          "Shopping Ads",
          "Video Ads"
        ],
        "required": false
      }
    ],
    "output": "A table of phrase, possible policy problem and safer wording; the corrected ad; proof or certificates the user may need. Say that only the ad platform decides.",
    "variations": 1
  },
  {
    "slug": "campaign-health-monitor",
    "name": "Campaign Health Monitor",
    "badge": "Campaign",
    "badgeColor": "#dd6b20",
    "description": "Turns this week's numbers into a health check.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "setup",
        "name": "Setup",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "monitor",
        "name": "Monitor",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Monitor Conversion Tracking",
        "desc": "A sudden drop in conversions often means broken tracking."
      },
      {
        "title": "Set Budget Pacing Alerts",
        "desc": "Know by mid-month if you'll overspend or underspend."
      },
      {
        "title": "Watch Quality Scores",
        "desc": "QS drops signal ad relevance or landing page issues."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Monitoring Setup",
        "type": "textarea",
        "placeholder": "e.g. Last week: CTR 4%, CPA $30. This week: CTR 2.5%, CPA $48, impression share 40%.",
        "required": true
      },
      {
        "name": "alertThreshold",
        "label": "Alert When",
        "type": "select",
        "options": [
          "CPA Increases 20%+",
          "CTR Drops 15%+",
          "Conversions Drop 25%+",
          "Budget Overspend",
          "Custom Threshold"
        ],
        "required": true
      },
      {
        "name": "frequency",
        "label": "Check Frequency",
        "type": "select",
        "options": [
          "Hourly",
          "Every 6 Hours",
          "Daily"
        ],
        "required": false
      }
    ],
    "output": "Status per metric in a table: last, now, change and green, amber or red; the most likely causes; what to check first; limits at which to worry next time.",
    "variations": 1
  },
  {
    "slug": "campaign-optimization-engine",
    "name": "Campaign Optimization Engine",
    "badge": "Campaign",
    "badgeColor": "#dd6b20",
    "description": "Ranks the changes that would help your campaign most.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "setup",
        "name": "Setup",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "monitor",
        "name": "Monitor",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Prioritize by Impact",
        "desc": "Focus on changes that affect the most spend first."
      },
      {
        "title": "Track Before & After",
        "desc": "Document baseline metrics before implementing changes."
      },
      {
        "title": "Implement in Batches",
        "desc": "Make 3-5 changes at a time so you can measure impact."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Campaign Data",
        "type": "textarea",
        "placeholder": "e.g. $5,000 a month, CPA $60, CTR 1.8%, landing page 1% conversion.",
        "required": true
      },
      {
        "name": "goal",
        "label": "Optimization Goal",
        "type": "select",
        "options": [
          "Reduce CPA",
          "Increase ROAS",
          "Scale Volume",
          "Improve Quality Scores",
          "Full Optimization"
        ],
        "required": true
      },
      {
        "name": "timeframe",
        "label": "Implementation Window",
        "type": "select",
        "options": [
          "This Week",
          "This Month",
          "This Quarter"
        ],
        "required": false
      }
    ],
    "output": "A ranked table of change, expected effect (high, medium, low), effort and why; the first change explained step by step; what not to touch yet.",
    "variations": 1
  },
  {
    "slug": "campaign-performance-predictor",
    "name": "Campaign Performance Predictor",
    "badge": "Campaign",
    "badgeColor": "#dd6b20",
    "description": "Estimates results before you launch, with the maths shown.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "setup",
        "name": "Setup",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "monitor",
        "name": "Monitor",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Be Specific About Audience",
        "desc": "The more detail about targeting, the better the prediction."
      },
      {
        "title": "Include Competition Level",
        "desc": "Competitive niches have higher CPCs and lower conversion rates."
      },
      {
        "title": "Factor in Seasonality",
        "desc": "Mention if you're launching during a peak or off-peak period."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Campaign Plan",
        "type": "textarea",
        "placeholder": "e.g. $40 a day, CPC about $2, page converts at 3%, sale worth $90.",
        "required": true
      },
      {
        "name": "budget",
        "label": "Planned Daily Budget ($)",
        "type": "number",
        "placeholder": "100",
        "required": true
      },
      {
        "name": "industry",
        "label": "Industry",
        "type": "select",
        "options": [
          "Ecommerce",
          "SaaS",
          "Legal",
          "Healthcare",
          "Real Estate",
          "Finance",
          "Education",
          "Other"
        ],
        "required": false
      },
      {
        "name": "goal",
        "label": "Primary Goal",
        "type": "select",
        "options": [
          "Conversions",
          "Revenue",
          "Leads",
          "Brand Awareness"
        ],
        "required": false
      }
    ],
    "output": "Low, expected and high case in a table with clicks, conversions, CPA and revenue; every formula and assumption; which assumption matters most. Label everything as an estimate. If CPC or conversion rate is missing, state the assumption used.",
    "variations": 1
  },
  {
    "slug": "campaign-scaling-assistant",
    "name": "Campaign Scaling Assistant",
    "badge": "Campaign",
    "badgeColor": "#dd6b20",
    "description": "Plans how to grow a winning campaign without breaking it.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "setup",
        "name": "Setup",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "monitor",
        "name": "Monitor",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Scale 15-20% Per Week",
        "desc": "Gradual increases maintain performance; big jumps crash it."
      },
      {
        "title": "Expand Keywords First",
        "desc": "Add new keywords before increasing bids on existing ones."
      },
      {
        "title": "Test New Match Types",
        "desc": "Broad match with Smart Bidding can unlock new volume."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Campaign to Scale",
        "type": "textarea",
        "placeholder": "e.g. $1,000 a month, CPA $25, 40 sales. Want $3,000 a month.",
        "required": true
      },
      {
        "name": "currentSpend",
        "label": "Current Monthly Spend ($)",
        "type": "number",
        "placeholder": "5000",
        "required": true
      },
      {
        "name": "targetSpend",
        "label": "Target Monthly Spend ($)",
        "type": "number",
        "placeholder": "15000",
        "required": false
      },
      {
        "name": "constraint",
        "label": "Key Constraint",
        "type": "select",
        "options": [
          "Keep CPA Under Target",
          "Maintain ROAS",
          "Maximize Volume",
          "Stay Within Budget"
        ],
        "required": false
      }
    ],
    "output": "Ready to scale or not, with the reason; steps by week with budget amounts; new keywords or audiences to add; the CPA at which to stop; how to go back.",
    "variations": 1
  },
  {
    "slug": "campaign-template-library",
    "name": "Campaign Template Library",
    "badge": "Campaign",
    "badgeColor": "#dd6b20",
    "description": "Gives you a filled-in campaign template for your business.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "setup",
        "name": "Setup",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "monitor",
        "name": "Monitor",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Start with Proven Templates",
        "desc": "Templates encode best practices\u2014customize from there."
      },
      {
        "title": "Adapt to Your Industry",
        "desc": "Modify bid strategies and targeting for your specific niche."
      },
      {
        "title": "Include Negative Keywords",
        "desc": "Templates include starter negative keyword lists."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "What are you advertising?",
        "type": "textarea",
        "placeholder": "e.g. Mobile car wash in Tampa, want bookings.",
        "required": true
      },
      {
        "name": "templateType",
        "label": "Campaign Type",
        "type": "select",
        "options": [
          "Search - Lead Gen",
          "Search - Ecommerce",
          "Shopping - Standard",
          "Shopping - PMax",
          "Display - Remarketing",
          "Display - Prospecting",
          "Video - YouTube"
        ],
        "required": true
      },
      {
        "name": "budget",
        "label": "Daily Budget ($)",
        "type": "number",
        "placeholder": "50",
        "required": false
      }
    ],
    "output": "Settings; ad groups with keywords and match types; negative keywords; headlines and descriptions inside Google limits; extensions; tracking to set up first.",
    "variations": 1
  },
  {
    "slug": "campaign-tools-suite",
    "name": "Campaign Tools Suite",
    "badge": "Campaign",
    "badgeColor": "#dd6b20",
    "description": "Helps with any campaign job: build, fix, bulk edit or scale.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "setup",
        "name": "Setup",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "monitor",
        "name": "Monitor",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Use Bulk Operations",
        "desc": "Save hours by making changes across campaigns simultaneously."
      },
      {
        "title": "Set Up Automation",
        "desc": "Automate repetitive tasks like bid adjustments and reporting."
      },
      {
        "title": "Monitor Competitors",
        "desc": "Track competitor activity in Auction Insights weekly."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "What do you need?",
        "type": "textarea",
        "placeholder": "e.g. Need new headlines for 5 ad groups and a negative list for a law firm.",
        "required": true
      },
      {
        "name": "action",
        "label": "Primary Action",
        "type": "select",
        "options": [
          "Create New Campaign",
          "Optimize Existing",
          "Bulk Edit",
          "Generate Reports",
          "Competitive Analysis"
        ],
        "required": true
      },
      {
        "name": "scale",
        "label": "Account Size",
        "type": "select",
        "options": [
          "Small (1-5 campaigns)",
          "Medium (5-20)",
          "Large (20-50)",
          "Enterprise (50+)"
        ],
        "required": false
      }
    ],
    "output": "Do exactly the job asked, in paste-ready form; then a short check list of what to look at after the change.",
    "variations": 1
  },
  {
    "slug": "caption-creator",
    "name": "Caption Creator",
    "badge": "Social Media",
    "badgeColor": "#e53e8c",
    "description": "Writes captions that fit the platform you choose.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "create",
        "name": "Create",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "schedule",
        "name": "Schedule",
        "icon": "\ud83d\udcc5"
      },
      {
        "id": "analytics",
        "name": "Analytics",
        "icon": "\ud83d\udcc8"
      }
    ],
    "tips": [
      {
        "title": "Adapt per platform",
        "desc": "Instagram captions can be long and storytelling; Twitter needs punchy; LinkedIn should be professional and insightful."
      },
      {
        "title": "Start with a hook",
        "desc": "The first line must capture attention \u2014 use questions, bold claims, or unexpected statements."
      },
      {
        "title": "Include emojis strategically",
        "desc": "Emojis increase engagement by 25% on Instagram but should be used sparingly on LinkedIn."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Post Topic",
        "type": "textarea",
        "placeholder": "e.g. New winter menu at our cafe, hot chocolate is back, cosy mood.",
        "required": true
      },
      {
        "name": "platform",
        "label": "Platform",
        "type": "select",
        "options": [
          "Instagram",
          "Facebook",
          "LinkedIn",
          "TikTok",
          "Twitter/X",
          "Universal (All Platforms)"
        ]
      },
      {
        "name": "tone",
        "label": "Tone",
        "type": "select",
        "options": [
          "Casual",
          "Professional",
          "Humorous",
          "Inspirational",
          "Educational",
          "Promotional"
        ]
      }
    ],
    "output": "One caption with a first line that works alone, body, call to action and hashtags that fit the platform. Each variation has a different opening.",
    "variations": 3,
    "picture": true
  },
  {
    "slug": "cart-recovery-ads",
    "name": "Cart Recovery Ads",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Writes ads that bring back people who left their cart.",
    "heroVideo": "/media/videos/Pinterest%20%2812%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "catalog",
        "name": "Catalog",
        "icon": "\ud83d\uded2"
      },
      {
        "id": "pricing",
        "name": "Pricing",
        "icon": "\ud83d\udcb2"
      },
      {
        "id": "promote",
        "name": "Promote",
        "icon": "\ud83d\udce3"
      }
    ],
    "tips": [
      {
        "title": "Name Your Products",
        "desc": "List the products or categories to focus on."
      },
      {
        "title": "Set Revenue Goals",
        "desc": "Include sales targets for strategy alignment."
      },
      {
        "title": "Describe Your Store",
        "desc": "Share your niche and customer type."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Product and why people hesitate",
        "type": "textarea",
        "placeholder": "e.g. $120 backpack, people worry about size and returns. Free 30-day returns.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Product/Brand Name",
        "type": "text",
        "placeholder": "Your product or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Target Market",
        "type": "text",
        "placeholder": "Who is your ideal customer?",
        "required": false
      }
    ],
    "output": "One complete ad that answers one named doubt: primary text, headline up to 40 characters, button and image idea. Each variation answers a different doubt. No fake urgency.",
    "variations": 3,
    "picture": true
  },
  {
    "slug": "case-study-writer",
    "name": "Case Study Writer",
    "badge": "Content Writing",
    "badgeColor": "#01b574",
    "description": "Turns a real customer result into a case study.",
    "heroVideo": "/media/videos/Pinterest%20%2813%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Define Your Topic",
        "desc": "Be specific about the subject for focused content."
      },
      {
        "title": "Set Target Length",
        "desc": "Specify word count for appropriate depth."
      },
      {
        "title": "Know Your Reader",
        "desc": "Describe your audience for the right tone and level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Customer, problem, work and result",
        "type": "textarea",
        "placeholder": "e.g. Bakery client, few online orders, we rebuilt the menu page, orders went from 20 to 55 a month.",
        "required": true
      },
      {
        "name": "tone",
        "label": "Tone of Voice",
        "type": "select",
        "options": [
          "Professional",
          "Casual",
          "Friendly",
          "Formal",
          "Persuasive"
        ],
        "required": false
      },
      {
        "name": "wordCount",
        "label": "Word Count",
        "type": "number",
        "placeholder": "500",
        "required": false
      }
    ],
    "output": "Title with the result; customer and problem; what was done; result with only the numbers given; lesson; call to action. Put [add quote from customer] where a quote belongs; never write one.",
    "variations": 1
  },
  {
    "slug": "client-reporting-portal",
    "name": "Client Reporting Portal",
    "badge": "Analytics",
    "badgeColor": "#805ad5",
    "description": "Turns raw numbers into a report your client understands.",
    "heroVideo": "/media/videos/Pinterest%20%2814%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "metrics",
        "name": "Metrics",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "insights",
        "name": "Insights",
        "icon": "\ud83d\udca1"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "Specify Time Range",
        "desc": "Define the date range for your analysis period."
      },
      {
        "title": "List Key Metrics",
        "desc": "Name the KPIs you care about most."
      },
      {
        "title": "Include Benchmarks",
        "desc": "Add industry benchmarks for comparison context."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Client, period and numbers",
        "type": "textarea",
        "placeholder": "e.g. June: spend $2,100, 64 leads, CPA $33. May: $2,000, 50 leads, CPA $40.",
        "required": true
      }
    ],
    "output": "Summary in three sentences; a table of metric, last period, this period and change; what was done; what it means; plan for next month.",
    "variations": 1
  },
  {
    "slug": "code-comments-generator",
    "name": "Code Comments Generator",
    "badge": "Developer",
    "badgeColor": "#a0aec0",
    "description": "Adds clear comments to your code without changing it.",
    "heroVideo": "/media/videos/Pinterest%20%2815%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Paste Your Code",
        "desc": "Include the actual code for accurate documentation."
      },
      {
        "title": "Specify Language",
        "desc": "Name the programming language used."
      },
      {
        "title": "Define Audience",
        "desc": "Is this for developers, users, or both?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your code",
        "type": "textarea",
        "placeholder": "Paste the function or file.",
        "required": true
      }
    ],
    "output": "The same code in one code block with comments that explain why, not what; then anything unclear or risky noticed. Do not change the code.",
    "variations": 1
  },
  {
    "slug": "cold-outreach-email",
    "name": "Cold Outreach Email",
    "badge": "Email",
    "badgeColor": "#d69e2e",
    "description": "Writes a short cold email that earns a reply.",
    "heroVideo": "/media/videos/Pinterest%20%2816%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "compose",
        "name": "Compose",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "personalize",
        "name": "Personalize",
        "icon": "\ud83d\udc64"
      },
      {
        "id": "sequence",
        "name": "Sequence",
        "icon": "\ud83d\udce8"
      }
    ],
    "tips": [
      {
        "title": "Know Your Recipient",
        "desc": "Describe who you are writing to for personalization."
      },
      {
        "title": "State Your Goal",
        "desc": "Define the email purpose: sell, inform, or follow up."
      },
      {
        "title": "Keep It Short",
        "desc": "Best emails are 50-125 words for optimal engagement."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Who you write to and what you offer",
        "type": "textarea",
        "placeholder": "e.g. Dentists in Ohio. We fill empty slots with text reminders.",
        "required": true
      },
      {
        "name": "subject",
        "label": "Email Subject",
        "type": "text",
        "placeholder": "Enter email subject line...",
        "required": false
      },
      {
        "name": "cta",
        "label": "Call to Action",
        "type": "text",
        "placeholder": "Shop Now, Learn More...",
        "required": false
      }
    ],
    "output": "Subject up to 50 characters; email under 110 words: why them, one problem, one offer, one easy question; a follow-up for three days later. No false \"I saw your post\" claims.",
    "variations": 3
  },
  {
    "slug": "comparison-chart-creator",
    "name": "Comparison Chart Creator",
    "badge": "Marketing",
    "badgeColor": "#ed64a6",
    "description": "Builds a fair comparison table.",
    "heroVideo": "/media/videos/Pinterest%20%2817%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "configure",
        "name": "Configure",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "generate",
        "name": "Generate",
        "icon": "\u26a1"
      },
      {
        "id": "results",
        "name": "Results",
        "icon": "\ud83d\udccb"
      }
    ],
    "tips": [
      {
        "title": "Be Detailed",
        "desc": "Provide specific information for accurate Comparison Chart Creator results."
      },
      {
        "title": "Set Clear Goals",
        "desc": "Define what success looks like for your task."
      },
      {
        "title": "Iterate Results",
        "desc": "Refine your input based on initial output."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "What to compare and for whom",
        "type": "textarea",
        "placeholder": "e.g. Our plan against two rivals. Paste features and prices for each.",
        "required": true
      }
    ],
    "output": "A table with the points buyers care about; \"Best for\" line per option; short advice on how to choose. Write \"not given\" for facts the user did not supply.",
    "variations": 1
  },
  {
    "slug": "competitive-benchmarking-ai",
    "name": "Competitive Benchmarking AI",
    "badge": "Analytics",
    "badgeColor": "#805ad5",
    "description": "Shows where you stand next to competitors, from facts you paste.",
    "heroVideo": "/media/videos/Pinterest%20%2818%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "competitors",
        "name": "Competitors",
        "icon": "\ud83c\udfc6"
      },
      {
        "id": "trends",
        "name": "Trends",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "strategy",
        "name": "Strategy",
        "icon": "\ud83e\udde0"
      }
    ],
    "tips": [
      {
        "title": "Specify Time Range",
        "desc": "Define the date range for your analysis period."
      },
      {
        "title": "List Key Metrics",
        "desc": "Name the KPIs you care about most."
      },
      {
        "title": "Include Benchmarks",
        "desc": "Add industry benchmarks for comparison context."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "You and your competitors",
        "type": "textarea",
        "placeholder": "Paste prices, ratings, offers or follower counts for you and 2-3 rivals.",
        "required": true
      }
    ],
    "output": "A table of point, you, each rival and who leads; where you win; where you lose; three moves. Use only the facts given.",
    "variations": 1
  },
  {
    "slug": "competitor-analysis-tool",
    "name": "Competitor Analysis Tool",
    "badge": "Analytics",
    "badgeColor": "#805ad5",
    "description": "Analyses a competitor from what you know and finds your edge.",
    "heroVideo": "/media/videos/Pinterest%20%2819%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "competitors",
        "name": "Competitors",
        "icon": "\ud83c\udfc6"
      },
      {
        "id": "trends",
        "name": "Trends",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "strategy",
        "name": "Strategy",
        "icon": "\ud83e\udde0"
      }
    ],
    "tips": [
      {
        "title": "Specify Time Range",
        "desc": "Define the date range for your analysis period."
      },
      {
        "title": "List Key Metrics",
        "desc": "Name the KPIs you care about most."
      },
      {
        "title": "Include Benchmarks",
        "desc": "Add industry benchmarks for comparison context."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Competitor and what you know",
        "type": "textarea",
        "placeholder": "e.g. FreshBox: $9 a meal, weekly plan, ads push speed. We cost $8 and are local.",
        "required": true
      }
    ],
    "output": "Strengths; weaknesses; who they target; gaps to use; a one-line positioning for the user; three messages to test. Separate facts given from guesses.",
    "variations": 1
  },
  {
    "slug": "content-gap-finder",
    "name": "Content Gap Finder",
    "badge": "SEO",
    "badgeColor": "#4299e1",
    "description": "Suggests topics your site should cover in your niche.",
    "heroVideo": "/media/videos/Pinterest%20%282%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Include Target URL",
        "desc": "Provide the page URL for specific analysis."
      },
      {
        "title": "Add Keywords",
        "desc": "List your primary and secondary target keywords."
      },
      {
        "title": "Mention Competitors",
        "desc": "Name competitors for comparison insights."
      }
    ],
    "formFields": [
      {
        "name": "websiteUrl",
        "label": "Your Website URL",
        "type": "text",
        "placeholder": "https://yoursite.com",
        "required": true
      },
      {
        "name": "competitorUrls",
        "label": "Competitor URLs",
        "type": "textarea",
        "placeholder": "One URL per line",
        "required": true
      },
      {
        "name": "niche",
        "label": "Niche / Industry",
        "type": "text",
        "placeholder": "e.g. Digital Marketing",
        "required": false
      }
    ],
    "output": "A table of topic, question it answers, reader stage and page type; the five to write first and why. Say that the sites were not opened and that search volume must be checked in a keyword tool.",
    "variations": 1
  },
  {
    "slug": "content-rewriter",
    "name": "Content Rewriter",
    "badge": "Text Editing",
    "badgeColor": "#38b2ac",
    "description": "Rewrites your text to fit a new goal or reader.",
    "heroVideo": "/media/videos/Pinterest%20%2820%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Define Your Topic",
        "desc": "Be specific about the subject for focused content."
      },
      {
        "title": "Set Target Length",
        "desc": "Specify word count for appropriate depth."
      },
      {
        "title": "Know Your Reader",
        "desc": "Describe your audience for the right tone and level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your text and what to change",
        "type": "textarea",
        "placeholder": "Paste the text. Make it simpler and friendlier for new customers.",
        "required": true
      }
    ],
    "output": "The rewritten text only, with every fact kept.",
    "variations": 3
  },
  {
    "slug": "conversion-path-analyzer",
    "name": "Conversion Path Analyzer",
    "badge": "ROI & Attribution",
    "badgeColor": "#805ad5",
    "description": "Finds where buyers drop out between first click and sale.",
    "heroVideo": "/media/videos/Pinterest%20%2821%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "analysis",
        "name": "Analysis",
        "icon": "\ud83d\udd0e"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "report",
        "name": "Report",
        "icon": "\ud83d\udccb"
      }
    ],
    "tips": [
      {
        "title": "Specify Time Range",
        "desc": "Define the date range for your analysis period."
      },
      {
        "title": "List Key Metrics",
        "desc": "Name the KPIs you care about most."
      },
      {
        "title": "Include Benchmarks",
        "desc": "Add industry benchmarks for comparison context."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your steps and numbers",
        "type": "textarea",
        "placeholder": "e.g. Ad 5,000 clicks, page 5,000, form start 600, form sent 150, sales 30.",
        "required": true
      }
    ],
    "output": "A table of step, people, rate to the next step and loss; the biggest leak; likely reasons; three fixes; what to measure next.",
    "variations": 1
  },
  {
    "slug": "copy-generator",
    "name": "Copy Generator",
    "badge": "Copywriting",
    "badgeColor": "#01b574",
    "description": "Writes marketing copy for whatever you need.",
    "heroVideo": "/media/videos/Pinterest%20%2822%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Be Detailed",
        "desc": "Provide specific information for accurate Copy Generator results."
      },
      {
        "title": "Set Clear Goals",
        "desc": "Define what success looks like for your task."
      },
      {
        "title": "Iterate Results",
        "desc": "Refine your input based on initial output."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "What you need and for whom",
        "type": "textarea",
        "placeholder": "e.g. Homepage text for a mobile dog groomer. Busy owners. Calm tone.",
        "required": true
      },
      {
        "name": "tone",
        "label": "Tone of Voice",
        "type": "select",
        "options": [
          "Professional",
          "Casual",
          "Friendly",
          "Formal",
          "Persuasive"
        ],
        "required": false
      },
      {
        "name": "wordCount",
        "label": "Word Count",
        "type": "number",
        "placeholder": "500",
        "required": false
      }
    ],
    "output": "The finished copy in the format asked, with headline, body and call to action. Each variation uses a different angle.",
    "variations": 3
  },
  {
    "slug": "creative-fatigue-predictor",
    "name": "Creative Fatigue Predictor",
    "badge": "Creative",
    "badgeColor": "#9f7aea",
    "description": "Estimates when an ad will wear out, from its trend.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "create",
        "name": "Create",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "library",
        "name": "Library",
        "icon": "\ud83d\udcc2"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\u2728"
      }
    ],
    "tips": [
      {
        "title": "Watch frequency closely",
        "desc": "Ads typically fatigue when frequency exceeds 3-4x \u2014 this tool alerts you before that threshold."
      },
      {
        "title": "Prepare replacements early",
        "desc": "Start designing replacement creatives when fatigue signals appear, not after performance crashes."
      },
      {
        "title": "Rotate strategically",
        "desc": "Don't replace all creatives at once \u2014 stagger refreshes to maintain consistent performance."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Weekly ad results",
        "type": "text",
        "placeholder": "e.g. Week 1: frequency 1.3, CTR 2.4%. Week 2: 1.9, 2.0%. Week 3: 2.6, 1.6%.",
        "required": true
      },
      {
        "name": "threshold",
        "label": "Fatigue Sensitivity",
        "type": "select",
        "options": [
          "Early Warning (Frequency 2+)",
          "Standard (Frequency 3+)",
          "Late Warning (Frequency 5+)"
        ]
      },
      {
        "name": "dateRange",
        "label": "Analysis Period",
        "type": "select",
        "options": [
          "Last 7 days",
          "Last 14 days",
          "Last 30 days",
          "Last 60 days"
        ]
      }
    ],
    "output": "Trend in a table; estimated time until CTR halves, with the sum shown and labelled as an estimate; warning signs; when to have the next ad ready; three ideas for it.",
    "variations": 1
  },
  {
    "slug": "creative-intelligence-platform",
    "name": "Creative Intelligence Platform",
    "badge": "Creative",
    "badgeColor": "#9f7aea",
    "description": "Groups your ads by style and shows what the winners share.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "metrics",
        "name": "Metrics",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "insights",
        "name": "Insights",
        "icon": "\ud83d\udca1"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "Let AI tag visuals",
        "desc": "AI automatically identifies elements in your creatives \u2014 people, colors, text overlays, product shots \u2014 and correlates with performance."
      },
      {
        "title": "Find winning patterns",
        "desc": "Discover which visual elements (bright colors, faces, lifestyle shots) drive the highest engagement in your niche."
      },
      {
        "title": "Build a creative library",
        "desc": "Organize all your ad assets by performance tier and visual attributes for faster future campaign builds."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your ads and results",
        "type": "text",
        "placeholder": "Describe each ad: image or video, headline, colour, CTR and sales.",
        "required": true
      },
      {
        "name": "analysisType",
        "label": "Analysis Type",
        "type": "select",
        "options": [
          "Full Creative Audit",
          "Top Performers Only",
          "Visual Element Analysis",
          "Format Comparison"
        ]
      },
      {
        "name": "format",
        "label": "Creative Format",
        "type": "select",
        "options": [
          "All Formats",
          "Static Images",
          "Videos",
          "Carousels",
          "Stories/Reels"
        ]
      }
    ],
    "output": "A table of ad with tags for format, hook, people, colour and result; what winners share; what losers share; a brief for the next ad. Say that only the descriptions were read.",
    "variations": 1
  },
  {
    "slug": "creative-optimization-ai",
    "name": "Creative Optimization AI",
    "badge": "Creative",
    "badgeColor": "#9f7aea",
    "description": "Improves one ad and plans which part to test first.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "create",
        "name": "Create",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "library",
        "name": "Library",
        "icon": "\ud83d\udcc2"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\u2728"
      }
    ],
    "tips": [
      {
        "title": "Test multiple variants",
        "desc": "Upload 5-10 creative variations and let AI identify the top 2-3 performers based on real conversion data."
      },
      {
        "title": "Optimize by audience",
        "desc": "Different audiences respond to different creatives \u2014 let AI match the best creative to each segment."
      },
      {
        "title": "Use dynamic creative",
        "desc": "Combine AI optimization with Meta's Dynamic Creative feature for maximum testing velocity."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "The ad and its results",
        "type": "textarea",
        "placeholder": "Describe the image or video, paste the text, add CTR and CPA.",
        "required": true
      },
      {
        "name": "optimizeFor",
        "label": "Optimize For",
        "type": "select",
        "options": [
          "Highest CTR",
          "Lowest CPA",
          "Best ROAS",
          "Maximum Engagement",
          "Most Conversions"
        ]
      },
      {
        "name": "testingSpeed",
        "label": "Testing Speed",
        "type": "select",
        "options": [
          "Conservative (7+ days)",
          "Standard (3-5 days)",
          "Aggressive (1-2 days)"
        ]
      }
    ],
    "output": "The weakest part and why; improved version in full; test order of hook, visual, offer and button; what result means a win.",
    "variations": 1
  },
  {
    "slug": "creative-performance-analyzer",
    "name": "Creative Performance Analyzer",
    "badge": "Creative",
    "badgeColor": "#9f7aea",
    "description": "Compares your ads and explains why some do better.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "metrics",
        "name": "Metrics",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "insights",
        "name": "Insights",
        "icon": "\ud83d\udca1"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "Compare formats",
        "desc": "See how your static images perform vs. videos vs. carousels across different audiences and placements."
      },
      {
        "title": "Analyze copy length",
        "desc": "Discover whether short punchy copy or longer storytelling drives better results for your products."
      },
      {
        "title": "Check placement fit",
        "desc": "Feed creatives and Stories creatives perform differently \u2014 analyze each separately for true insights."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Ads and results to compare",
        "type": "text",
        "placeholder": "e.g. Ad A: video, CTR 2.8%, CPA $18. Ad B: photo, CTR 1.1%, CPA $41.",
        "required": true
      },
      {
        "name": "breakdownBy",
        "label": "Breakdown By",
        "type": "select",
        "options": [
          "Creative Format",
          "Copy Length",
          "CTA Type",
          "Visual Elements",
          "Placement",
          "All Dimensions"
        ]
      },
      {
        "name": "metric",
        "label": "Primary Metric",
        "type": "select",
        "options": [
          "ROAS",
          "CPA",
          "CTR",
          "Engagement Rate",
          "Conversion Rate"
        ]
      }
    ],
    "output": "A ranked table with the numbers given; likely reasons tied to format, hook, length and button; what to repeat; what to stop; next ad to make.",
    "variations": 1
  },
  {
    "slug": "creative-refresh-agent",
    "name": "Creative Refresh Agent",
    "badge": "Creative",
    "badgeColor": "#9f7aea",
    "description": "Writes fresh versions of a tired ad.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "create",
        "name": "Create",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "library",
        "name": "Library",
        "icon": "\ud83d\udcc2"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\u2728"
      }
    ],
    "tips": [
      {
        "title": "Set auto-refresh rules",
        "desc": "Configure rules like 'refresh when CTR drops 20% from peak' for hands-free creative management."
      },
      {
        "title": "Pre-approve templates",
        "desc": "Create approved creative templates so the agent can generate new variations within your brand guidelines."
      },
      {
        "title": "Stagger refreshes",
        "desc": "Rotate creatives across ad sets at different times to avoid performance dips across all campaigns."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "The tired ad",
        "type": "textarea",
        "placeholder": "Paste the ad and say what still works, e.g. the offer is good, the image is old.",
        "required": true
      },
      {
        "name": "refreshTrigger",
        "label": "Refresh Trigger",
        "type": "select",
        "options": [
          "CTR drops 20%",
          "Frequency exceeds 3x",
          "CPA increases 30%",
          "Engagement drops 25%",
          "Custom threshold"
        ]
      },
      {
        "name": "refreshAction",
        "label": "Refresh Action",
        "type": "select",
        "options": [
          "Generate new variations",
          "Rotate existing creatives",
          "Suggest refresh only (manual)",
          "Auto-replace lowest performer"
        ]
      }
    ],
    "output": "What to keep; one refreshed ad with new hook, primary text, headline up to 40 characters, button and visual idea. Each variation changes the hook, not the offer.",
    "variations": 3,
    "picture": true
  },
  {
    "slug": "cross-sell-ad-generator",
    "name": "Cross Sell Ad Generator",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Writes ads that offer past buyers the right next product.",
    "heroVideo": "/media/videos/Pinterest%20%2828%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Name Your Products",
        "desc": "List the products or categories to focus on."
      },
      {
        "title": "Set Revenue Goals",
        "desc": "Include sales targets for strategy alignment."
      },
      {
        "title": "Describe Your Store",
        "desc": "Share your niche and customer type."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "What they bought and what goes with it",
        "type": "textarea",
        "placeholder": "e.g. Bought a coffee machine. Offer our monthly bean box, $18.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Product/Brand Name",
        "type": "text",
        "placeholder": "Your product or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Target Market",
        "type": "text",
        "placeholder": "Who is your ideal customer?",
        "required": false
      }
    ],
    "output": "One complete ad that links both products: primary text, headline up to 40 characters, button, image idea and who to show it to.",
    "variations": 3,
    "picture": true
  },
  {
    "slug": "cta-writer",
    "name": "Cta Writer",
    "badge": "Copywriting",
    "badgeColor": "#01b574",
    "description": "Writes calls to action people actually tap.",
    "heroVideo": "/media/videos/Pinterest%20%2829%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Define Your Topic",
        "desc": "Be specific about the subject for focused content."
      },
      {
        "title": "Set Target Length",
        "desc": "Specify word count for appropriate depth."
      },
      {
        "title": "Know Your Reader",
        "desc": "Describe your audience for the right tone and level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "What happens when they tap",
        "type": "textarea",
        "placeholder": "e.g. Free 15-minute skin check for acne clients.",
        "required": true
      },
      {
        "name": "tone",
        "label": "Tone of Voice",
        "type": "select",
        "options": [
          "Professional",
          "Casual",
          "Friendly",
          "Formal",
          "Persuasive"
        ],
        "required": false
      },
      {
        "name": "wordCount",
        "label": "Word Count",
        "type": "number",
        "placeholder": "500",
        "required": false
      }
    ],
    "output": "Ten calls to action in a table: button text up to 25 characters, line to put above it and when to use it. Then the two to test first.",
    "variations": 1
  },
  {
    "slug": "ctr-predictor",
    "name": "CTR Predictor",
    "badge": "PPC Optimization",
    "badgeColor": "#FBBC05",
    "description": "Judges how clickable your Google ad is before it goes live.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "analysis",
        "name": "Analysis",
        "icon": "\ud83d\udd0e"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "report",
        "name": "Report",
        "icon": "\ud83d\udccb"
      }
    ],
    "tips": [
      {
        "title": "Test Multiple Headlines",
        "desc": "Enter several headline variations to compare predicted CTR."
      },
      {
        "title": "Include Numbers",
        "desc": "Ads with numbers ('Save 30%', 'Free in 24hrs') get higher CTR."
      },
      {
        "title": "Add Urgency",
        "desc": "Time-sensitive language ('Today Only', 'Limited') boosts clicks."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Ad Copy to Predict",
        "type": "textarea",
        "placeholder": "Paste headlines, descriptions and the keyword.",
        "required": true
      },
      {
        "name": "position",
        "label": "Expected Position",
        "type": "select",
        "options": [
          "Absolute Top (1)",
          "Top (2-3)",
          "Bottom of Page (4-7)",
          "Unknown"
        ],
        "required": false
      },
      {
        "name": "industry",
        "label": "Industry",
        "type": "text",
        "placeholder": "e.g. insurance, software, retail",
        "required": false
      }
    ],
    "output": "Likely CTR band (low, average, high) with the reasons and labelled as a judgement, not a measured number; a table of headline, strength and problem; improved headlines up to 30 characters.",
    "variations": 1
  },
  {
    "slug": "customer-journey-intelligence",
    "name": "Customer Journey Intelligence",
    "badge": "Analytics",
    "badgeColor": "#805ad5",
    "description": "Maps your customer's path and what to say at each step.",
    "heroVideo": "/media/videos/Pinterest%20%2830%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "metrics",
        "name": "Metrics",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "insights",
        "name": "Insights",
        "icon": "\ud83d\udca1"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "Specify Time Range",
        "desc": "Define the date range for your analysis period."
      },
      {
        "title": "List Key Metrics",
        "desc": "Name the KPIs you care about most."
      },
      {
        "title": "Include Benchmarks",
        "desc": "Add industry benchmarks for comparison context."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Customer and how they buy",
        "type": "textarea",
        "placeholder": "e.g. Couples booking a wedding venue, usually 3 months of comparing.",
        "required": true
      }
    ],
    "output": "A table of stage, what they think, where they look, what stops them and what to send; the weakest stage; one ready message for it.",
    "variations": 1
  },
  {
    "slug": "dayparting-optimizer",
    "name": "Dayparting Optimizer",
    "badge": "PPC Optimization",
    "badgeColor": "#FBBC05",
    "description": "Plans the hours and days your ads should run.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "performance",
        "name": "Performance",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\udd27"
      }
    ],
    "tips": [
      {
        "title": "Analyze 90+ Days",
        "desc": "Need at least 90 days of data for reliable hourly patterns."
      },
      {
        "title": "Check Weekends Separately",
        "desc": "Weekend performance often differs dramatically from weekdays."
      },
      {
        "title": "Don't Over-Restrict",
        "desc": "Cutting too many hours limits Smart Bidding's learning."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Schedule Analysis Request",
        "type": "textarea",
        "placeholder": "e.g. Open 9-6, most calls 10-12, weekend clicks but no sales.",
        "required": true
      },
      {
        "name": "timezone",
        "label": "Timezone",
        "type": "text",
        "placeholder": "e.g. EST, PST, GMT, IST",
        "required": true
      },
      {
        "name": "businessType",
        "label": "Business Type",
        "type": "select",
        "options": [
          "B2B (Weekday Focus)",
          "B2C (All Week)",
          "Ecommerce (24/7)",
          "Local (Business Hours)",
          "Custom"
        ],
        "required": false
      }
    ],
    "output": "A weekly schedule table with bid change in percent per block; reasons from the input; hours to switch off; when to check again.",
    "variations": 1
  },
  {
    "slug": "device-optimization",
    "name": "Device Optimization",
    "badge": "PPC Optimization",
    "badgeColor": "#FBBC05",
    "description": "Suggests what to change for mobile, desktop and tablet.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "performance",
        "name": "Performance",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\udd27"
      }
    ],
    "tips": [
      {
        "title": "Check Mobile Landing Pages",
        "desc": "Slow mobile pages kill conversion rates\u2014test speed first."
      },
      {
        "title": "Consider User Intent",
        "desc": "Mobile users often research; desktop users often buy."
      },
      {
        "title": "Bid Down on Tablets",
        "desc": "Tablets rarely convert well\u2014start with -30% bid adjustment."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Device Performance Data",
        "type": "textarea",
        "placeholder": "e.g. Mobile: 3% CTR, CPA $70. Desktop: 2% CTR, CPA $32.",
        "required": true
      },
      {
        "name": "focus",
        "label": "Primary Device Issue",
        "type": "select",
        "options": [
          "Mobile CPA Too High",
          "Desktop Converting Better",
          "Tablet Wasting Spend",
          "Need Device Strategy",
          "Full Analysis"
        ],
        "required": true
      },
      {
        "name": "industry",
        "label": "Industry",
        "type": "text",
        "placeholder": "e.g. ecommerce, lead gen, app installs",
        "required": false
      }
    ],
    "output": "A table of device, result, bid change and reason; fixes for the weaker device's page; when to check again.",
    "variations": 1
  },
  {
    "slug": "dynamic-product-ads",
    "name": "Dynamic Product Ads",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Writes text templates for catalog ads.",
    "heroVideo": "/media/videos/Pinterest%20%2833%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "catalog",
        "name": "Catalog",
        "icon": "\ud83d\uded2"
      },
      {
        "id": "pricing",
        "name": "Pricing",
        "icon": "\ud83d\udcb2"
      },
      {
        "id": "promote",
        "name": "Promote",
        "icon": "\ud83d\udce3"
      }
    ],
    "tips": [
      {
        "title": "Name Your Products",
        "desc": "List the products or categories to focus on."
      },
      {
        "title": "Set Revenue Goals",
        "desc": "Include sales targets for strategy alignment."
      },
      {
        "title": "Describe Your Store",
        "desc": "Share your niche and customer type."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your catalog and audience",
        "type": "textarea",
        "placeholder": "e.g. 200 dresses, $40-90, women 25-40, free returns.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Product/Brand Name",
        "type": "text",
        "placeholder": "Your product or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Target Market",
        "type": "text",
        "placeholder": "Who is your ideal customer?",
        "required": false
      }
    ],
    "output": "Primary text and headline templates using {{product.name}} and {{product.price}} for viewed, added to cart and bought; who to exclude; feed fields to check first.",
    "variations": 1
  },
  {
    "slug": "ecommerce-ad-platform",
    "name": "Ecommerce Ad Platform",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Plans ads for your online shop from first visit to repeat order.",
    "heroVideo": "/media/videos/Pinterest%20%2834%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "catalog",
        "name": "Catalog",
        "icon": "\ud83d\uded2"
      },
      {
        "id": "pricing",
        "name": "Pricing",
        "icon": "\ud83d\udcb2"
      },
      {
        "id": "promote",
        "name": "Promote",
        "icon": "\ud83d\udce3"
      }
    ],
    "tips": [
      {
        "title": "Name Your Products",
        "desc": "List the products or categories to focus on."
      },
      {
        "title": "Set Revenue Goals",
        "desc": "Include sales targets for strategy alignment."
      },
      {
        "title": "Describe Your Store",
        "desc": "Share your niche and customer type."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Shop, products and budget",
        "type": "textarea",
        "placeholder": "e.g. Pet toys, average order $32, $900 a month.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Product/Brand Name",
        "type": "text",
        "placeholder": "Your product or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Target Market",
        "type": "text",
        "placeholder": "Who is your ideal customer?",
        "required": false
      }
    ],
    "output": "A table of stage, audience, channel, budget and message that adds up to the budget; one finished ad per stage; numbers to watch.",
    "variations": 1
  },
  {
    "slug": "email-writer",
    "name": "Email Writer",
    "badge": "Email",
    "badgeColor": "#d69e2e",
    "description": "Writes the email you need, ready to send.",
    "heroVideo": "/media/videos/Pinterest%20%2835%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "compose",
        "name": "Compose",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "personalize",
        "name": "Personalize",
        "icon": "\ud83d\udc64"
      },
      {
        "id": "sequence",
        "name": "Sequence",
        "icon": "\ud83d\udce8"
      }
    ],
    "tips": [
      {
        "title": "Know Your Recipient",
        "desc": "Describe who you are writing to for personalization."
      },
      {
        "title": "State Your Goal",
        "desc": "Define the email purpose: sell, inform, or follow up."
      },
      {
        "title": "Keep It Short",
        "desc": "Best emails are 50-125 words for optimal engagement."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Who it is for and what it should do",
        "type": "textarea",
        "placeholder": "e.g. Tell clients prices go up 8% from March, keep them happy.",
        "required": true
      },
      {
        "name": "subject",
        "label": "Email Subject",
        "type": "text",
        "placeholder": "Enter email subject line...",
        "required": false
      },
      {
        "name": "cta",
        "label": "Call to Action",
        "type": "text",
        "placeholder": "Shop Now, Learn More...",
        "required": false
      }
    ],
    "output": "Subject; email with greeting, clear point in the first two lines, body and one action. Each variation takes a different approach.",
    "variations": 3
  },
  {
    "slug": "engagement-calculator",
    "name": "Engagement Calculator",
    "badge": "Analytics",
    "badgeColor": "#805ad5",
    "description": "Works out your engagement rate and what it means.",
    "heroVideo": "/media/videos/Pinterest%20%2836%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "configure",
        "name": "Configure",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "generate",
        "name": "Generate",
        "icon": "\u26a1"
      },
      {
        "id": "results",
        "name": "Results",
        "icon": "\ud83d\udccb"
      }
    ],
    "tips": [
      {
        "title": "Specify Time Range",
        "desc": "Define the date range for your analysis period."
      },
      {
        "title": "List Key Metrics",
        "desc": "Name the KPIs you care about most."
      },
      {
        "title": "Include Benchmarks",
        "desc": "Add industry benchmarks for comparison context."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Followers and post numbers",
        "type": "textarea",
        "placeholder": "e.g. 4,200 followers. Last 5 posts: 120, 95, 300, 80, 150 likes and 6, 4, 22, 3, 9 comments.",
        "required": true
      }
    ],
    "output": "Engagement rate per post and average with the formula shown; best and worst post; what the best one tells; three ideas to raise it.",
    "variations": 1
  },
  {
    "slug": "exam-prep-content",
    "name": "Exam Prep Content",
    "badge": "Education",
    "badgeColor": "#63b3ed",
    "description": "Makes practice questions and answers from your topic.",
    "heroVideo": "/media/videos/Pinterest%20%2837%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Name the Subject",
        "desc": "Specify the exact topic or course."
      },
      {
        "title": "Set Difficulty",
        "desc": "Indicate beginner, intermediate, or advanced."
      },
      {
        "title": "Define Format",
        "desc": "Choose notes, flashcards, quiz, or summary."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Subject, level and topics",
        "type": "textarea",
        "placeholder": "e.g. GCSE Biology, photosynthesis and respiration.",
        "required": true
      }
    ],
    "output": "Key facts; ten questions from easy to hard; answers with a short reason in a separate section; common mistakes.",
    "variations": 1
  },
  {
    "slug": "explainer-generator",
    "name": "Explainer Generator",
    "badge": "Developer",
    "badgeColor": "#a0aec0",
    "description": "Explains something hard in simple words.",
    "heroVideo": "/media/videos/Pinterest%20%284%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Paste Your Code",
        "desc": "Include the actual code for accurate documentation."
      },
      {
        "title": "Specify Language",
        "desc": "Name the programming language used."
      },
      {
        "title": "Define Audience",
        "desc": "Is this for developers, users, or both?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "What to explain and to whom",
        "type": "textarea",
        "placeholder": "e.g. Explain compound interest to a 14-year-old.",
        "required": true
      }
    ],
    "output": "One-line answer; step-by-step explanation; everyday example; common misunderstanding; quick check question with answer.",
    "variations": 1
  },
  {
    "slug": "facebook-ads-manager",
    "name": "Facebook Ads Manager",
    "badge": "Facebook/Meta",
    "badgeColor": "#1877F2",
    "description": "Reviews your Facebook campaigns and says what to change today.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "creative",
        "name": "Creative",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Use bulk actions",
        "desc": "Edit budgets, bids, and statuses across multiple campaigns simultaneously to save hours of manual work."
      },
      {
        "title": "Track change history",
        "desc": "Monitor every modification made by your team or automations and correlate changes with performance shifts."
      },
      {
        "title": "Set up alerts",
        "desc": "Configure performance alerts for CPA spikes, budget depletion, and ROAS drops to catch issues early."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Campaign results",
        "type": "text",
        "placeholder": "e.g. Campaign A: $300, 12 sales. Campaign B: $280, 2 sales, frequency 5.",
        "required": true
      },
      {
        "name": "viewLevel",
        "label": "View Level",
        "type": "select",
        "options": [
          "Campaign",
          "Ad Set",
          "Ad",
          "All Levels"
        ]
      },
      {
        "name": "dateRange",
        "label": "Date Range",
        "type": "select",
        "options": [
          "Today",
          "Last 7 days",
          "Last 30 days",
          "Last 90 days"
        ]
      }
    ],
    "output": "A table of campaign, result and action (scale, keep, fix, pause) with the reason; steps in Ads Manager for the first action; what to check tomorrow.",
    "variations": 1
  },
  {
    "slug": "facebook-ads-orchestrator",
    "name": "Facebook Ads Orchestrator",
    "badge": "Facebook/Meta",
    "badgeColor": "#1877F2",
    "description": "Plans several Facebook campaigns so they work together.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "creative",
        "name": "Creative",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Map your funnel",
        "desc": "Set up campaigns for each funnel stage (awareness, consideration, conversion) with coordinated budgets."
      },
      {
        "title": "Prevent overlap",
        "desc": "Use exclusion rules to ensure audiences don't see the same ads across multiple campaigns."
      },
      {
        "title": "Balance budgets",
        "desc": "Allocate 60% to proven performers and 20% each to testing and scaling campaigns."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Campaign Strategy Description",
        "type": "textarea",
        "placeholder": "e.g. Spring launch: cold audience, retargeting and past buyers, $4,000 a month.",
        "required": true
      },
      {
        "name": "campaignCount",
        "label": "Number of Campaigns",
        "type": "select",
        "options": [
          "2-3",
          "4-6",
          "7-10",
          "10+"
        ]
      },
      {
        "name": "totalBudget",
        "label": "Total Monthly Budget ($)",
        "type": "number",
        "placeholder": "10000"
      }
    ],
    "output": "A table of campaign, objective, audience, exclusions, budget and message that adds up to the total; order and dates; how to avoid overlap; decision rules.",
    "variations": 1
  },
  {
    "slug": "facebook-ads-performance-grader",
    "name": "Facebook Ads Performance Grader",
    "badge": "Grader",
    "badgeColor": "#38a169",
    "description": "Grades your Facebook ads from your numbers.",
    "heroVideo": "/media/videos/Pinterest%20%287%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "analysis",
        "name": "Analysis",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "scoring",
        "name": "Scoring",
        "icon": "\u2b50"
      },
      {
        "id": "recommendations",
        "name": "Fixes",
        "icon": "\ud83d\udd27"
      }
    ],
    "tips": [
      {
        "title": "Provide Full URL",
        "desc": "Include your complete website or account URL for thorough analysis."
      },
      {
        "title": "Compare Competitors",
        "desc": "Add competitor URLs to benchmark your performance."
      },
      {
        "title": "Track Over Time",
        "desc": "Run monthly to track improvement progress."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your numbers",
        "type": "textarea",
        "placeholder": "e.g. Spend $1,200, CTR 0.8%, CPC $1.90, 20 sales, $58 average order.",
        "required": true
      }
    ],
    "output": "CPA and ROAS worked out with the sums shown; a table of metric, value, grade A-F and reason; three fixes in order. Say that grades are a judgement from the numbers given.",
    "variations": 1
  },
  {
    "slug": "facebook-marketing-suite",
    "name": "Facebook Marketing Suite",
    "badge": "Facebook/Meta",
    "badgeColor": "#1877F2",
    "description": "Gives you a month of Facebook: posts, one ad and replies.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "creative",
        "name": "Creative",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Connect all assets",
        "desc": "Link your Facebook Page, Instagram account, and ad account for a complete marketing command center."
      },
      {
        "title": "Schedule content",
        "desc": "Plan organic and paid content together on one calendar for consistent brand messaging."
      },
      {
        "title": "Track holistically",
        "desc": "View organic reach alongside paid performance to understand your true marketing impact."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your business",
        "type": "textarea",
        "placeholder": "e.g. Family pizzeria in Cork, want more weekday orders.",
        "required": true
      },
      {
        "name": "focus",
        "label": "Primary Focus",
        "type": "select",
        "options": [
          "Paid Advertising",
          "Content Scheduling",
          "Analytics & Reporting",
          "Full Suite"
        ]
      },
      {
        "name": "platforms",
        "label": "Platforms",
        "type": "select",
        "options": [
          "Facebook Only",
          "Facebook + Instagram",
          "Facebook + Instagram + Messenger"
        ]
      }
    ],
    "output": "Goal; four weeks of post ideas in a table; three posts written in full; one ad; replies to common comments.",
    "variations": 1
  },
  {
    "slug": "facebook-performance-dashboard",
    "name": "Facebook Performance Dashboard",
    "badge": "Facebook/Meta",
    "badgeColor": "#1877F2",
    "description": "Turns your Facebook numbers into a clear one-page view.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "creative",
        "name": "Creative",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Pin key metrics",
        "desc": "Keep ROAS, CPA, and daily spend visible at the top of your dashboard for instant health checks."
      },
      {
        "title": "Compare periods",
        "desc": "Use period-over-period comparisons to spot trends \u2014 this week vs last week, this month vs last month."
      },
      {
        "title": "Share with stakeholders",
        "desc": "Generate shareable dashboard links for clients and team members who need read-only access."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your numbers by period",
        "type": "text",
        "placeholder": "e.g. May: reach 20k, spend $400, 15 sales. June: 26k, $520, 14 sales.",
        "required": true
      },
      {
        "name": "dashboardType",
        "label": "Dashboard View",
        "type": "select",
        "options": [
          "Executive Summary",
          "Campaign Deep Dive",
          "Creative Performance",
          "Audience Analysis"
        ]
      },
      {
        "name": "refreshRate",
        "label": "Data Refresh Rate",
        "type": "select",
        "options": [
          "Real-time",
          "Hourly",
          "Daily"
        ]
      }
    ],
    "output": "A table of metric, before, now and change; what improved; what got worse; the likely reason; the one thing to do next.",
    "variations": 1
  },
  {
    "slug": "faq-generator",
    "name": "FAQ Generator",
    "badge": "Content Writing",
    "badgeColor": "#01b574",
    "description": "Writes the questions customers ask, with clear answers.",
    "heroVideo": "/media/videos/Pinterest%281%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Define Your Topic",
        "desc": "Be specific about the subject for focused content."
      },
      {
        "title": "Set Target Length",
        "desc": "Specify word count for appropriate depth."
      },
      {
        "title": "Know Your Reader",
        "desc": "Describe your audience for the right tone and level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Business and facts",
        "type": "textarea",
        "placeholder": "e.g. Airbnb near York. Check-in 3 pm, dogs allowed, free parking, no lift.",
        "required": true
      },
      {
        "name": "tone",
        "label": "Tone of Voice",
        "type": "select",
        "options": [
          "Professional",
          "Casual",
          "Friendly",
          "Formal",
          "Persuasive"
        ],
        "required": false
      },
      {
        "name": "wordCount",
        "label": "Word Count",
        "type": "number",
        "placeholder": "500",
        "required": false
      }
    ],
    "output": "Eight to ten questions with short answers based on the facts given; write [add your answer] where a fact is missing.",
    "variations": 1
  },
  {
    "slug": "faq-schema-writer",
    "name": "FAQ Schema Writer",
    "badge": "Schema",
    "badgeColor": "#4299e1",
    "description": "Turns your questions and answers into FAQ schema code.",
    "heroVideo": "/media/videos/Pinterest%2810%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Include Target URL",
        "desc": "Provide the page URL for specific analysis."
      },
      {
        "title": "Add Keywords",
        "desc": "List your primary and secondary target keywords."
      },
      {
        "title": "Mention Competitors",
        "desc": "Name competitors for comparison insights."
      }
    ],
    "formFields": [
      {
        "name": "questions",
        "label": "Questions & Answers",
        "type": "textarea",
        "placeholder": "Q: What is SEO?\nA: Search Engine Optimization...",
        "required": true
      },
      {
        "name": "pageUrl",
        "label": "Page URL",
        "type": "text",
        "placeholder": "https://example.com/page",
        "required": false
      }
    ],
    "output": "One valid JSON-LD FAQPage script in a code block using exactly the questions and answers given; where to paste it; how to test it.",
    "variations": 1
  },
  {
    "slug": "free-keyword-tools",
    "name": "Free Keyword Tools",
    "badge": "SEO",
    "badgeColor": "#4299e1",
    "description": "Suggests keywords around your main term.",
    "heroVideo": "/media/videos/Pinterest%2811%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "technical",
        "name": "Technical",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "content",
        "name": "Content",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "ranking",
        "name": "Rankings",
        "icon": "\ud83d\udcc8"
      }
    ],
    "tips": [
      {
        "title": "Include Target URL",
        "desc": "Provide the page URL for specific analysis."
      },
      {
        "title": "Add Keywords",
        "desc": "List your primary and secondary target keywords."
      },
      {
        "title": "Mention Competitors",
        "desc": "Name competitors for comparison insights."
      }
    ],
    "formFields": [
      {
        "name": "seedKeyword",
        "label": "Seed Keyword",
        "type": "text",
        "placeholder": "e.g. digital marketing",
        "required": true
      },
      {
        "name": "country",
        "label": "Target Country",
        "type": "select",
        "options": [
          "US",
          "UK",
          "India",
          "Australia",
          "Canada",
          "Global"
        ],
        "required": false
      },
      {
        "name": "language",
        "label": "Language",
        "type": "select",
        "options": [
          "English",
          "Spanish",
          "French",
          "German",
          "Hindi"
        ],
        "required": false
      }
    ],
    "output": "A table of keyword, intent and page to use it on, about 20 rows; five long keywords to start with. Do not give search volumes; say they must be checked in a keyword tool.",
    "variations": 1
  },
  {
    "slug": "geo-targeting-optimizer",
    "name": "Geo Targeting Optimizer",
    "badge": "PPC Optimization",
    "badgeColor": "#FBBC05",
    "description": "Decides which places deserve more or less ad money.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "performance",
        "name": "Performance",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\udd27"
      }
    ],
    "tips": [
      {
        "title": "Check Location Settings",
        "desc": "Use 'Presence' not 'Presence or Interest' to avoid irrelevant clicks."
      },
      {
        "title": "Analyze by City",
        "desc": "Performance varies dramatically even within the same state."
      },
      {
        "title": "Exclude Low-Performing Areas",
        "desc": "Excluding bad geos is as important as boosting good ones."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Geographic Strategy",
        "type": "textarea",
        "placeholder": "e.g. Austin: $500, 20 leads. Dallas: $500, 6 leads. Want to add Houston.",
        "required": true
      },
      {
        "name": "scope",
        "label": "Geographic Scope",
        "type": "select",
        "options": [
          "City-Level",
          "State/Region",
          "Country-Level",
          "Radius Targeting",
          "Global"
        ],
        "required": true
      },
      {
        "name": "locations",
        "label": "Target Locations",
        "type": "text",
        "placeholder": "e.g. New York, California, United States",
        "required": false
      }
    ],
    "output": "A table of place, spend, leads, CPA and bid change; places to exclude; how to test a new place; next check.",
    "variations": 1
  },
  {
    "slug": "google-ads-budget-calculator",
    "name": "Google Ads Budget Calculator",
    "badge": "Google Ads",
    "badgeColor": "#EA4335",
    "description": "Works out the Google Ads budget your goal needs.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "keywords",
        "name": "Keywords",
        "icon": "\ud83d\udd11"
      },
      {
        "id": "bidding",
        "name": "Bidding",
        "icon": "\ud83d\udcb5"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Start with Goals",
        "desc": "Budget = Target Conversions x Target CPA. Work backwards."
      },
      {
        "title": "Add 20% Buffer",
        "desc": "CPC fluctuates\u2014budget 20% extra for consistent delivery."
      },
      {
        "title": "Test with 3-Month Commitment",
        "desc": "Google Ads needs 2-4 weeks to optimize; plan for 3 months."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Budget Requirements",
        "type": "textarea",
        "placeholder": "e.g. Roofing company, 20 leads a month, a job is worth $3,000.",
        "required": true
      },
      {
        "name": "targetConversions",
        "label": "Monthly Conversion Target",
        "type": "number",
        "placeholder": "100",
        "required": true
      },
      {
        "name": "targetCpa",
        "label": "Target CPA ($)",
        "type": "number",
        "placeholder": "25",
        "required": false
      },
      {
        "name": "industry",
        "label": "Industry",
        "type": "select",
        "options": [
          "Ecommerce",
          "SaaS/Software",
          "Legal",
          "Healthcare",
          "Real Estate",
          "Education",
          "Finance",
          "Other"
        ],
        "required": false
      }
    ],
    "output": "Monthly and daily budget from target conversions times CPA, with the sum shown; low and high case; what it returns; what to do if the budget is too high. State any CPA assumed.",
    "variations": 1
  },
  {
    "slug": "google-ads-performance-grader",
    "name": "Google Ads Performance Grader",
    "badge": "Grader",
    "badgeColor": "#38a169",
    "description": "Grades your Google Ads account and lists the fixes.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "analysis",
        "name": "Analysis",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "scoring",
        "name": "Scoring",
        "icon": "\u2b50"
      },
      {
        "id": "recommendations",
        "name": "Fixes",
        "icon": "\ud83d\udd27"
      }
    ],
    "tips": [
      {
        "title": "Share Honest Data",
        "desc": "Accurate metrics = accurate grading and recommendations."
      },
      {
        "title": "Include Competitor Context",
        "desc": "Mention your main competitors for benchmark comparison."
      },
      {
        "title": "Grade Monthly",
        "desc": "Track your grade over time to measure improvement."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Account Performance Data",
        "type": "textarea",
        "placeholder": "e.g. $2,500 a month, 50 leads, CTR 3%, Quality Score around 5, 200 broad keywords.",
        "required": true
      },
      {
        "name": "spend",
        "label": "Monthly Spend ($)",
        "type": "number",
        "placeholder": "5000",
        "required": false
      },
      {
        "name": "industry",
        "label": "Industry",
        "type": "text",
        "placeholder": "e.g. legal, ecommerce, healthcare",
        "required": false
      },
      {
        "name": "focus",
        "label": "Grade Focus",
        "type": "select",
        "options": [
          "Full Account Grade",
          "Quality Score Focus",
          "Wasted Spend Focus",
          "CTR Improvement",
          "Competitive Analysis"
        ],
        "required": false
      }
    ],
    "output": "A table of area, what the numbers say, grade A-F and fix; overall grade; top three fixes in order; what could not be graded.",
    "variations": 1
  },
  {
    "slug": "google-analytics-grader",
    "name": "Google Analytics Grader",
    "badge": "Grader",
    "badgeColor": "#38a169",
    "description": "Checks your Analytics setup from what you describe.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "analysis",
        "name": "Analysis",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "scoring",
        "name": "Scoring",
        "icon": "\u2b50"
      },
      {
        "id": "recommendations",
        "name": "Fixes",
        "icon": "\ud83d\udd27"
      }
    ],
    "tips": [
      {
        "title": "Check Tag Firing",
        "desc": "Use Google Tag Assistant to verify tags fire on every page."
      },
      {
        "title": "Verify Conversions",
        "desc": "Compare GA conversions with actual sales/leads for accuracy."
      },
      {
        "title": "Link Google Ads",
        "desc": "GA4 to Google Ads linking enables audience sharing and ROAS."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Analytics Setup Details",
        "type": "textarea",
        "placeholder": "e.g. GA4 installed, no conversions set, two tags on the same page, Ads not linked.",
        "required": true
      },
      {
        "name": "version",
        "label": "Analytics Version",
        "type": "select",
        "options": [
          "GA4",
          "Universal Analytics",
          "Both",
          "Not Sure"
        ],
        "required": true
      },
      {
        "name": "focus",
        "label": "Audit Focus",
        "type": "select",
        "options": [
          "Tracking Setup",
          "Goal Configuration",
          "Event Tracking",
          "Attribution",
          "Full Audit"
        ],
        "required": false
      }
    ],
    "output": "A table of area, status, risk and fix; \"Set up first\" steps in order; how to test each one in GA4.",
    "variations": 1
  },
  {
    "slug": "hashtag-generator",
    "name": "Hashtag Generator",
    "badge": "Social Media",
    "badgeColor": "#e53e8c",
    "description": "Builds hashtag sets for a post.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Mix hashtag sizes",
        "desc": "Use 10 large (1M+ posts), 10 medium (100K-1M), and 10 small (10K-100K) hashtags for optimal reach."
      },
      {
        "title": "Rotate sets",
        "desc": "Don't use the same 30 hashtags every post \u2014 create 5 different sets and rotate to avoid shadowban risk."
      },
      {
        "title": "Include branded tags",
        "desc": "Create a unique branded hashtag for your business and include it in every post for community building."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Post Topic or Niche",
        "type": "textarea",
        "placeholder": "e.g. Vegan lunch ideas for office workers, small account.",
        "required": true
      },
      {
        "name": "platform",
        "label": "Platform",
        "type": "select",
        "options": [
          "Instagram",
          "TikTok",
          "Twitter/X",
          "LinkedIn",
          "Universal"
        ]
      },
      {
        "name": "count",
        "label": "Hashtag Count",
        "type": "select",
        "options": [
          "10 hashtags",
          "15 hashtags",
          "20 hashtags",
          "30 hashtags (Instagram max)"
        ]
      }
    ],
    "output": "One set mixing broad, niche and specific tags in the number asked, in a copy-ready line; a first caption line to go with it. Say that current popularity was not checked.",
    "variations": 3
  },
  {
    "slug": "image-resizer",
    "name": "Image Resizer",
    "badge": "Creative",
    "badgeColor": "#9f7aea",
    "description": "Tells you the right sizes and crops for every Meta placement.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "create",
        "name": "Create",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "library",
        "name": "Library",
        "icon": "\ud83d\udcc2"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\u2728"
      }
    ],
    "tips": [
      {
        "title": "Start with highest res",
        "desc": "Upload the highest resolution version of your creative \u2014 resizing down maintains quality, sizing up doesn't."
      },
      {
        "title": "Check focal points",
        "desc": "Ensure your product or key message stays visible after cropping for different aspect ratios."
      },
      {
        "title": "Batch process",
        "desc": "Upload all your creatives at once and generate all placement sizes in a single batch to save time."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Image URL or Description",
        "type": "textarea",
        "placeholder": "e.g. Square product photo with text at the bottom. Need Stories and Reels.",
        "required": true
      },
      {
        "name": "targetPlacements",
        "label": "Target Placements",
        "type": "select",
        "options": [
          "All Meta Placements",
          "Feed Only (1:1 & 4:5)",
          "Stories & Reels (9:16)",
          "Marketplace (1:1)",
          "Custom Sizes"
        ]
      },
      {
        "name": "outputFormat",
        "label": "Output Format",
        "type": "select",
        "options": [
          "PNG (Best Quality)",
          "JPEG (Smaller Size)",
          "WebP (Modern Browsers)"
        ]
      }
    ],
    "output": "A table of placement, size in pixels, ratio and how to crop this image; where to keep text clear of buttons; steps in a free editor. Say that this tool gives sizes and does not edit the file.",
    "variations": 1
  },
  {
    "slug": "instagram-ai-automation",
    "name": "Instagram AI Automation",
    "badge": "Instagram",
    "badgeColor": "#E4405F",
    "description": "Plans your Instagram replies and routines so you save time.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "creative",
        "name": "Creative",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Auto-engage safely",
        "desc": "Set natural interaction patterns with delays between actions to avoid Instagram's automation detection limits."
      },
      {
        "title": "Schedule for peak hours",
        "desc": "Post when your audience is most active \u2014 typically 11am-1pm and 7pm-9pm in your target timezone."
      },
      {
        "title": "Automate DM responses",
        "desc": "Set up keyword-triggered DM replies for common inquiries about pricing, availability, and links."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your account and what takes time",
        "type": "textarea",
        "placeholder": "e.g. Nail salon, 40 DMs a day asking prices and free slots.",
        "required": true
      },
      {
        "name": "automationType",
        "label": "Automation Type",
        "type": "select",
        "options": [
          "Post Scheduling",
          "Comment Auto-Reply",
          "DM Automation",
          "Story Interactions",
          "Full Workflow"
        ]
      },
      {
        "name": "frequency",
        "label": "Posting Frequency",
        "type": "select",
        "options": [
          "Daily",
          "3x per week",
          "5x per week",
          "Multiple per day"
        ]
      }
    ],
    "output": "What to automate and what to answer yourself; ready replies for the five most common messages; comment and DM trigger words; weekly routine. Say that the rules are set up in Instagram or a messaging tool.",
    "variations": 1
  },
  {
    "slug": "instagram-caption-generator",
    "name": "Instagram Caption Generator",
    "badge": "Instagram",
    "badgeColor": "#E4405F",
    "description": "Writes captions that stop the scroll.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "creative",
        "name": "Creative",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Hook in first line",
        "desc": "The first line must stop the scroll \u2014 use a question, bold statement, or number to grab attention before the 'more' cutoff."
      },
      {
        "title": "Include a CTA",
        "desc": "Every caption should end with a clear call-to-action: save, share, comment, click link in bio, or DM."
      },
      {
        "title": "Use line breaks",
        "desc": "Break text into short paragraphs with spacing for easy mobile readability."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Post Topic or Image Description",
        "type": "textarea",
        "placeholder": "e.g. Reel of our baker shaping croissants at 5 am. Audience: locals.",
        "required": true
      },
      {
        "name": "tone",
        "label": "Caption Tone",
        "type": "select",
        "options": [
          "Casual & Fun",
          "Professional",
          "Inspirational",
          "Educational",
          "Witty & Humorous",
          "Storytelling"
        ]
      },
      {
        "name": "postType",
        "label": "Post Type",
        "type": "select",
        "options": [
          "Feed Post",
          "Reel",
          "Carousel",
          "Story",
          "IGTV"
        ]
      },
      {
        "name": "hashtagCount",
        "label": "Hashtag Count",
        "type": "select",
        "options": [
          "5 hashtags",
          "10 hashtags",
          "15 hashtags",
          "20 hashtags",
          "30 hashtags (max)"
        ]
      }
    ],
    "output": "One caption: first line under 100 characters, short body with line breaks, call to action and hashtags. Each variation has a different hook.",
    "variations": 3,
    "picture": true
  },
  {
    "slug": "instagram-content-scheduler",
    "name": "Instagram Content Scheduler",
    "badge": "Instagram",
    "badgeColor": "#E4405F",
    "description": "Builds your Instagram calendar with post ideas and captions.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "creative",
        "name": "Creative",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Plan 2 weeks ahead",
        "desc": "Batch-create content biweekly so you always have a buffer and never scramble for last-minute posts."
      },
      {
        "title": "Mix content types",
        "desc": "Alternate between carousels (highest saves), Reels (highest reach), and single images (brand consistency)."
      },
      {
        "title": "Preview your grid",
        "desc": "Check the visual feed preview before scheduling to ensure aesthetic consistency across your profile."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Content Plan Description",
        "type": "textarea",
        "placeholder": "e.g. Plant shop, 4 posts a week, want more online orders.",
        "required": true
      },
      {
        "name": "postsPerWeek",
        "label": "Posts Per Week",
        "type": "select",
        "options": [
          "3 posts",
          "5 posts",
          "7 posts (daily)",
          "10+ posts",
          "14 posts (2x daily)"
        ]
      },
      {
        "name": "contentMix",
        "label": "Content Mix",
        "type": "select",
        "options": [
          "Balanced (Reels + Carousels + Images)",
          "Reels-Heavy (60% Reels)",
          "Carousel-Heavy (60% Carousels)",
          "Custom Mix"
        ]
      }
    ],
    "output": "A table for two weeks with day, format, idea, hook and goal; full captions for the first three posts; what to prepare in one sitting.",
    "variations": 1
  },
  {
    "slug": "instagram-engagement-analyzer",
    "name": "Instagram Engagement Analyzer",
    "badge": "Instagram",
    "badgeColor": "#E4405F",
    "description": "Finds what your followers react to, from your post numbers.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "creative",
        "name": "Creative",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Track saves over likes",
        "desc": "Saves indicate high-value content that users want to revisit \u2014 Instagram's algorithm weights saves heavily."
      },
      {
        "title": "Monitor story drop-off",
        "desc": "Check where viewers exit your story sequence to optimize the number of frames and content flow."
      },
      {
        "title": "Benchmark weekly",
        "desc": "Compare engagement rates week-over-week to spot trends before they become problems."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Post results",
        "type": "text",
        "placeholder": "e.g. Reel: 300 likes, 40 saves. Photo: 90 likes, 2 saves. 4,000 followers.",
        "required": true
      },
      {
        "name": "analysisType",
        "label": "Analysis Focus",
        "type": "select",
        "options": [
          "Overall Engagement",
          "Reels Performance",
          "Stories Analytics",
          "Hashtag Effectiveness",
          "Audience Growth"
        ]
      },
      {
        "name": "dateRange",
        "label": "Date Range",
        "type": "select",
        "options": [
          "Last 7 days",
          "Last 14 days",
          "Last 30 days",
          "Last 90 days"
        ]
      }
    ],
    "output": "Engagement rate per post with the formula; a ranked table; what the best posts share; what to post next week; what to stop.",
    "variations": 1
  },
  {
    "slug": "instagram-influencer-finder",
    "name": "Instagram Influencer Finder",
    "badge": "Instagram",
    "badgeColor": "#E4405F",
    "description": "Helps you choose the right creators and write to them.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "creative",
        "name": "Creative",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Check engagement rate",
        "desc": "Look for 3-6% engagement rate for micro-influencers (10K-100K) \u2014 anything below 1% suggests fake followers."
      },
      {
        "title": "Verify audience quality",
        "desc": "Check follower demographics match your target market \u2014 a fitness influencer's audience should care about fitness."
      },
      {
        "title": "Start with micro-influencers",
        "desc": "Micro-influencers (10K-50K) often deliver higher ROI than mega-influencers due to trust and niche relevance."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Niche or Product Category",
        "type": "textarea",
        "placeholder": "e.g. Skincare for teens, $500 budget, UK, 10k-50k followers.",
        "required": true
      },
      {
        "name": "followerRange",
        "label": "Follower Range",
        "type": "select",
        "options": [
          "Nano (1K-10K)",
          "Micro (10K-50K)",
          "Mid-Tier (50K-500K)",
          "Macro (500K-1M)",
          "Mega (1M+)"
        ]
      },
      {
        "name": "location",
        "label": "Target Location",
        "type": "text",
        "placeholder": "e.g., United States, UK, India"
      }
    ],
    "output": "Profile of the right creator; search terms and hashtags to find them; a check list to spot fake followers; a first message; fair things to offer for the budget. Never invent names of creators.",
    "variations": 1
  },
  {
    "slug": "instagram-management-tools",
    "name": "Instagram Management Tools",
    "badge": "Instagram",
    "badgeColor": "#E4405F",
    "description": "Sets up a simple weekly system for running Instagram.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "creative",
        "name": "Creative",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Centralize everything",
        "desc": "Manage multiple Instagram accounts from one dashboard instead of switching between apps and browser tabs."
      },
      {
        "title": "Monitor competitors",
        "desc": "Track 3-5 competitors' posting frequency, content types, and engagement to benchmark your performance."
      },
      {
        "title": "Respond within 1 hour",
        "desc": "Comments and DMs replied to within 60 minutes get 5x higher engagement and conversion rates."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Account and time you have",
        "type": "textarea",
        "placeholder": "e.g. 2 accounts, one person, 5 hours a week.",
        "required": true
      },
      {
        "name": "feature",
        "label": "Primary Feature",
        "type": "select",
        "options": [
          "Full Management Suite",
          "Scheduling Only",
          "Analytics & Reporting",
          "Comment & DM Management",
          "Competitor Tracking"
        ]
      },
      {
        "name": "accountCount",
        "label": "Number of Accounts",
        "type": "select",
        "options": [
          "1 account",
          "2-5 accounts",
          "6-10 accounts",
          "10+ accounts"
        ]
      }
    ],
    "output": "A weekly timetable; what to check each day; ready replies; what to track in a small table; what to drop.",
    "variations": 1
  },
  {
    "slug": "instagram-marketing-platform",
    "name": "Instagram Marketing Platform",
    "badge": "Instagram",
    "badgeColor": "#E4405F",
    "description": "Builds an Instagram plan from followers to sales.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "creative",
        "name": "Creative",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Integrate Shopping",
        "desc": "Enable Instagram Shopping tags on product posts to create a seamless discovery-to-purchase journey."
      },
      {
        "title": "Use Collab posts",
        "desc": "Co-author posts with complementary brands or influencers to tap into their audience and double your reach."
      },
      {
        "title": "Leverage Guides",
        "desc": "Create Instagram Guides to curate your best content by topic \u2014 they rank in search and add long-form value."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Business Description & Goals",
        "type": "textarea",
        "placeholder": "e.g. Handmade rings, 1,200 followers, want 10 sales a month.",
        "required": true
      },
      {
        "name": "businessType",
        "label": "Business Type",
        "type": "select",
        "options": [
          "E-commerce / DTC",
          "Service Business",
          "Personal Brand",
          "Agency",
          "B2B",
          "Restaurant / Local"
        ]
      },
      {
        "name": "primaryGoal",
        "label": "Primary Goal",
        "type": "select",
        "options": [
          "Follower Growth",
          "Sales & Revenue",
          "Brand Awareness",
          "Lead Generation",
          "Community Building"
        ]
      }
    ],
    "output": "Profile fixes; content pillars with examples; path from post to purchase; one ad; four-week plan; numbers to watch.",
    "variations": 1
  },
  {
    "slug": "instagram-reels-optimizer",
    "name": "Instagram Reels Optimizer",
    "badge": "Instagram",
    "badgeColor": "#E4405F",
    "description": "Improves your Reel idea or script for more watch time.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "creative",
        "name": "Creative",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Hook in 0.5 seconds",
        "desc": "The first half-second determines if viewers watch or scroll \u2014 start with motion, text, or a surprising visual."
      },
      {
        "title": "Use trending audio",
        "desc": "Reels with trending audio get 2-5x more distribution \u2014 check the Reels tab for audio with the trending arrow."
      },
      {
        "title": "Keep it 7-15 seconds",
        "desc": "Short Reels get more replays (which counts as views), boosting the algorithm signal for wider distribution."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Reel Topic or Script",
        "type": "textarea",
        "placeholder": "e.g. 30-second Reel: how we pack an order. Starts with our logo.",
        "required": true
      },
      {
        "name": "reelLength",
        "label": "Target Length",
        "type": "select",
        "options": [
          "Under 7 seconds",
          "7-15 seconds",
          "15-30 seconds",
          "30-60 seconds",
          "60-90 seconds"
        ]
      },
      {
        "name": "goal",
        "label": "Reel Goal",
        "type": "select",
        "options": [
          "Maximum Reach",
          "Drive Profile Visits",
          "Get Saves & Shares",
          "Drive Link Clicks",
          "Promote Product"
        ]
      }
    ],
    "output": "What slows it down; new script in a table of seconds, picture, words on screen and voice; three hooks; caption. Do not name trending sounds; say where to find them.",
    "variations": 1
  },
  {
    "slug": "instagram-shopping-ads",
    "name": "Instagram Shopping Ads",
    "badge": "Instagram",
    "badgeColor": "#E4405F",
    "description": "Writes shopping ads for your products on Instagram.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "creative",
        "name": "Creative",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Use lifestyle imagery",
        "desc": "Products shown in real-life contexts (worn, used, styled) outperform plain product shots by 2-3x in Shopping ads."
      },
      {
        "title": "Tag multiple products",
        "desc": "Tag 3-5 products per post to increase the chance of a viewer finding something they want to buy."
      },
      {
        "title": "Retarget viewers",
        "desc": "Create custom audiences from people who viewed your product pages but didn't purchase for high-intent retargeting."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Product or Catalog Description",
        "type": "textarea",
        "placeholder": "e.g. Silver earrings, $35-60, women 25-40, gifts.",
        "required": true
      },
      {
        "name": "catalogSize",
        "label": "Catalog Size",
        "type": "select",
        "options": [
          "1-10 products",
          "10-50 products",
          "50-200 products",
          "200+ products"
        ]
      },
      {
        "name": "adFormat",
        "label": "Shopping Ad Format",
        "type": "select",
        "options": [
          "Feed Shopping Ads",
          "Explore Shopping Ads",
          "All Formats"
        ]
      }
    ],
    "output": "One complete ad: products to show, primary text, headline up to 40 characters, button, image idea and audience.",
    "variations": 3,
    "picture": true
  },
  {
    "slug": "instagram-story-ads-manager",
    "name": "Instagram Story Ads Manager",
    "badge": "Instagram",
    "badgeColor": "#E4405F",
    "description": "Writes Story ads screen by screen.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "creative",
        "name": "Creative",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Design for vertical",
        "desc": "Stories are 9:16 \u2014 design specifically for this format, never repurpose square or horizontal content."
      },
      {
        "title": "Add interactive elements",
        "desc": "Polls, quizzes, and emoji sliders increase engagement 3x and signal to the algorithm that your ad is valuable."
      },
      {
        "title": "Keep text minimal",
        "desc": "Stories are consumed fast \u2014 use large, bold text with a clear CTA. Aim for under 15 words per frame."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Ad Campaign Description",
        "type": "textarea",
        "placeholder": "e.g. Flash sale on gym wear, 24 hours, want website visits.",
        "required": true
      },
      {
        "name": "storyFormat",
        "label": "Story Format",
        "type": "select",
        "options": [
          "Single Image",
          "Single Video",
          "Carousel (Multi-Frame)",
          "Interactive (Poll/Quiz)",
          "Collection"
        ]
      },
      {
        "name": "objective",
        "label": "Campaign Objective",
        "type": "select",
        "options": [
          "Traffic (Swipe Up)",
          "Conversions",
          "App Installs",
          "Lead Generation",
          "Brand Awareness"
        ]
      }
    ],
    "output": "A Story of three to five screens in a table: picture, words on screen up to ten words, sticker; call to action; audience.",
    "variations": 3,
    "picture": true
  },
  {
    "slug": "intelligent-automation-platform",
    "name": "Intelligent Automation Platform",
    "badge": "AI Agent",
    "badgeColor": "#0075ff",
    "description": "Finds marketing tasks to automate and shows how.",
    "heroVideo": "/media/videos/Pinterest%2829%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "build",
        "name": "Build",
        "icon": "\ud83c\udfd7\ufe0f"
      },
      {
        "id": "triggers",
        "name": "Triggers",
        "icon": "\u26a1"
      },
      {
        "id": "logs",
        "name": "Logs",
        "icon": "\ud83d\udccb"
      }
    ],
    "tips": [
      {
        "title": "Describe the Process",
        "desc": "Explain the workflow you want to automate."
      },
      {
        "title": "Set Triggers",
        "desc": "Define what events should start the automation."
      },
      {
        "title": "Define Actions",
        "desc": "List what should happen when triggered."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Tasks you repeat",
        "type": "textarea",
        "placeholder": "e.g. Copy leads from Facebook to a sheet, then email them by hand.",
        "required": true
      }
    ],
    "output": "A table of task, trigger, action, tool type and time saved only if the user gave times; the first one step by step; what to keep manual.",
    "variations": 1
  },
  {
    "slug": "internal-linking-suggestions",
    "name": "Internal Linking Suggestions",
    "badge": "SEO",
    "badgeColor": "#4299e1",
    "description": "Plans links between your pages.",
    "heroVideo": "/media/videos/Pinterest%283%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "configure",
        "name": "Configure",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "generate",
        "name": "Generate",
        "icon": "\u26a1"
      },
      {
        "id": "results",
        "name": "Results",
        "icon": "\ud83d\udccb"
      }
    ],
    "tips": [
      {
        "title": "Include Target URL",
        "desc": "Provide the page URL for specific analysis."
      },
      {
        "title": "Add Keywords",
        "desc": "List your primary and secondary target keywords."
      },
      {
        "title": "Mention Competitors",
        "desc": "Name competitors for comparison insights."
      }
    ],
    "formFields": [
      {
        "name": "pageUrl",
        "label": "Page URL",
        "type": "text",
        "placeholder": "https://yoursite.com/blog/article",
        "required": true
      },
      {
        "name": "sitemapUrl",
        "label": "Sitemap URL",
        "type": "text",
        "placeholder": "https://yoursite.com/sitemap.xml",
        "required": false
      },
      {
        "name": "maxSuggestions",
        "label": "Max Suggestions",
        "type": "select",
        "options": [
          "5",
          "10",
          "20",
          "50"
        ],
        "required": false
      }
    ],
    "output": "Link ideas in a table: from page, words to link, to page and why; rules to follow. Work only from the addresses given and say that the pages were not opened.",
    "variations": 1
  },
  {
    "slug": "inventory-based-ad-manager",
    "name": "Inventory Based Ad Manager",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Decides what to advertise from your stock.",
    "heroVideo": "/media/videos/Pinterest%2830%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "catalog",
        "name": "Catalog",
        "icon": "\ud83d\uded2"
      },
      {
        "id": "pricing",
        "name": "Pricing",
        "icon": "\ud83d\udcb2"
      },
      {
        "id": "promote",
        "name": "Promote",
        "icon": "\ud83d\udce3"
      }
    ],
    "tips": [
      {
        "title": "Name Your Products",
        "desc": "List the products or categories to focus on."
      },
      {
        "title": "Set Revenue Goals",
        "desc": "Include sales targets for strategy alignment."
      },
      {
        "title": "Describe Your Store",
        "desc": "Share your niche and customer type."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Products and stock",
        "type": "textarea",
        "placeholder": "e.g. Red mug 3 left, blue mug 120 left, plates 40 left and slow.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Product/Brand Name",
        "type": "text",
        "placeholder": "Your product or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Target Market",
        "type": "text",
        "placeholder": "Who is your ideal customer?",
        "required": false
      }
    ],
    "output": "A table of product, stock and decision (push, keep, pause) with the reason; an ad for the product to push; a clearance idea for slow stock.",
    "variations": 1
  },
  {
    "slug": "keyword-audit-tool",
    "name": "Keyword Audit Tool",
    "badge": "Audit",
    "badgeColor": "#38a169",
    "description": "Finds wasteful and overlapping keywords in your list.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "analysis",
        "name": "Analysis",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "scoring",
        "name": "Scoring",
        "icon": "\u2b50"
      },
      {
        "id": "recommendations",
        "name": "Fixes",
        "icon": "\ud83d\udd27"
      }
    ],
    "tips": [
      {
        "title": "Export Full Keyword List",
        "desc": "Include all keywords\u2014even paused ones\u2014for a complete audit."
      },
      {
        "title": "Include Search Terms",
        "desc": "Search term data reveals real queries triggering your keywords."
      },
      {
        "title": "Check for Duplicates",
        "desc": "Duplicate keywords across ad groups cannibalize each other."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Keywords to Audit",
        "type": "textarea",
        "placeholder": "Paste keyword, cost, clicks, conversions, one per line.",
        "required": true
      },
      {
        "name": "focus",
        "label": "Audit Priority",
        "type": "select",
        "options": [
          "Wasted Spend",
          "Keyword Cannibalization",
          "Quality Score Issues",
          "Match Type Review",
          "Full Keyword Audit"
        ],
        "required": true
      },
      {
        "name": "period",
        "label": "Data Period",
        "type": "select",
        "options": [
          "Last 30 Days",
          "Last 90 Days",
          "Last 6 Months",
          "Last Year"
        ],
        "required": false
      }
    ],
    "output": "A table of keyword, problem and action; money spent without a conversion, added up; overlapping groups; negatives to add; keywords to raise.",
    "variations": 1
  },
  {
    "slug": "keyword-cluster-generator",
    "name": "Keyword Cluster Generator",
    "badge": "SEO",
    "badgeColor": "#4299e1",
    "description": "Groups your keywords into topics, one page each.",
    "heroVideo": "/media/videos/Pinterest%2832%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "technical",
        "name": "Technical",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "content",
        "name": "Content",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "ranking",
        "name": "Rankings",
        "icon": "\ud83d\udcc8"
      }
    ],
    "tips": [
      {
        "title": "Include Target URL",
        "desc": "Provide the page URL for specific analysis."
      },
      {
        "title": "Add Keywords",
        "desc": "List your primary and secondary target keywords."
      },
      {
        "title": "Mention Competitors",
        "desc": "Name competitors for comparison insights."
      }
    ],
    "formFields": [
      {
        "name": "keywords",
        "label": "Keywords",
        "type": "textarea",
        "placeholder": "One keyword per line",
        "required": true
      },
      {
        "name": "clusterMethod",
        "label": "Clustering Method",
        "type": "select",
        "options": [
          "Semantic",
          "Intent-Based",
          "Topic-Based"
        ],
        "required": false
      }
    ],
    "output": "A table of cluster, main keyword, other keywords and page type; order to build the pages. Every keyword given must appear exactly once.",
    "variations": 1
  },
  {
    "slug": "keyword-intent-detector",
    "name": "Keyword Intent Detector",
    "badge": "SEO",
    "badgeColor": "#4299e1",
    "description": "Labels what searchers want from each keyword.",
    "heroVideo": "/media/videos/Pinterest%2833%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "technical",
        "name": "Technical",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "content",
        "name": "Content",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "ranking",
        "name": "Rankings",
        "icon": "\ud83d\udcc8"
      }
    ],
    "tips": [
      {
        "title": "Include Target URL",
        "desc": "Provide the page URL for specific analysis."
      },
      {
        "title": "Add Keywords",
        "desc": "List your primary and secondary target keywords."
      },
      {
        "title": "Mention Competitors",
        "desc": "Name competitors for comparison insights."
      }
    ],
    "formFields": [
      {
        "name": "keywords",
        "label": "Keywords",
        "type": "textarea",
        "placeholder": "One keyword per line",
        "required": true
      },
      {
        "name": "outputFormat",
        "label": "Output Format",
        "type": "select",
        "options": [
          "Table",
          "JSON",
          "CSV"
        ],
        "required": false
      }
    ],
    "output": "A table of keyword, intent (learn, compare, buy, find a site), why, and page to send them to. Cover every keyword given.",
    "variations": 1
  },
  {
    "slug": "keyword-research-tool",
    "name": "Keyword Research Tool",
    "badge": "SEO",
    "badgeColor": "#4299e1",
    "description": "Suggests keywords with intent and a page for each.",
    "heroVideo": "/media/videos/Pinterest%2835%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "technical",
        "name": "Technical",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "content",
        "name": "Content",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "ranking",
        "name": "Rankings",
        "icon": "\ud83d\udcc8"
      }
    ],
    "tips": [
      {
        "title": "Include Target URL",
        "desc": "Provide the page URL for specific analysis."
      },
      {
        "title": "Add Keywords",
        "desc": "List your primary and secondary target keywords."
      },
      {
        "title": "Mention Competitors",
        "desc": "Name competitors for comparison insights."
      }
    ],
    "formFields": [
      {
        "name": "seedKeyword",
        "label": "Seed Keyword",
        "type": "text",
        "placeholder": "e.g. email marketing",
        "required": true
      },
      {
        "name": "country",
        "label": "Target Country",
        "type": "select",
        "options": [
          "US",
          "UK",
          "India",
          "Australia",
          "Canada",
          "Global"
        ],
        "required": false
      },
      {
        "name": "difficulty",
        "label": "Max Difficulty",
        "type": "select",
        "options": [
          "Easy (0-30)",
          "Medium (30-60)",
          "Hard (60-100)",
          "Any"
        ],
        "required": false
      }
    ],
    "output": "About 25 keywords in a table: keyword, intent, difficulty guess (easy, medium, hard) marked as a guess, page idea; five to start with. No search volumes; say where to check them.",
    "variations": 1
  },
  {
    "slug": "landing-page-audit",
    "name": "Landing Page Audit",
    "badge": "Audit",
    "badgeColor": "#38a169",
    "description": "Reviews your landing page from the text you paste.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "analysis",
        "name": "Analysis",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "scoring",
        "name": "Scoring",
        "icon": "\u2b50"
      },
      {
        "id": "recommendations",
        "name": "Fixes",
        "icon": "\ud83d\udd27"
      }
    ],
    "tips": [
      {
        "title": "Test Page Speed",
        "desc": "Pages loading > 3 seconds lose 53% of mobile visitors."
      },
      {
        "title": "Match Ad to Landing Page",
        "desc": "Headline on page must match the ad that brought them there."
      },
      {
        "title": "Single CTA Focus",
        "desc": "One clear call-to-action converts better than multiple options."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Page text and traffic source",
        "type": "textarea",
        "placeholder": "Paste the headline, text and button, and say where visitors come from.",
        "required": true
      },
      {
        "name": "url",
        "label": "Primary Landing Page URL",
        "type": "text",
        "placeholder": "https://yoursite.com/landing-page",
        "required": true
      },
      {
        "name": "goal",
        "label": "Conversion Goal",
        "type": "select",
        "options": [
          "Form Submission",
          "Purchase",
          "Phone Call",
          "App Download",
          "Sign Up"
        ],
        "required": false
      }
    ],
    "output": "First impression in one line; a table of part, problem and fix for headline, offer, proof, form and button; rewritten top section; three tests. Say that the page was not opened and speed was not measured.",
    "variations": 1
  },
  {
    "slug": "lead-magnet-creator",
    "name": "Lead Magnet Creator",
    "badge": "Marketing",
    "badgeColor": "#ed64a6",
    "description": "Plans and writes a free download people want.",
    "heroVideo": "/media/videos/Pinterest%2837%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "configure",
        "name": "Configure",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "generate",
        "name": "Generate",
        "icon": "\u26a1"
      },
      {
        "id": "results",
        "name": "Results",
        "icon": "\ud83d\udccb"
      }
    ],
    "tips": [
      {
        "title": "Be Detailed",
        "desc": "Provide specific information for accurate Lead Magnet Creator results."
      },
      {
        "title": "Set Clear Goals",
        "desc": "Define what success looks like for your task."
      },
      {
        "title": "Iterate Results",
        "desc": "Refine your input based on initial output."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Business and ideal lead",
        "type": "textarea",
        "placeholder": "e.g. Accountant for freelancers, leads worry about tax dates.",
        "required": true
      }
    ],
    "output": "Title; what it is and why it works for this lead; full contents written out; form text; thank-you email.",
    "variations": 1
  },
  {
    "slug": "linkedin-ad-copy-generator",
    "name": "LinkedIn Ad Copy Generator",
    "badge": "LinkedIn",
    "badgeColor": "#0077B5",
    "description": "Writes LinkedIn ads for business buyers.",
    "heroVideo": "/media/videos/Pinterest%2838%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Name Your Platform",
        "desc": "Specify which social platform for optimized output."
      },
      {
        "title": "Describe Your Brand",
        "desc": "Share your brand voice for consistent messaging."
      },
      {
        "title": "Include Context",
        "desc": "Mention the occasion, trend, or campaign theme."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Offer and job titles",
        "type": "textarea",
        "placeholder": "e.g. Payroll software demo for HR managers, 50-200 staff.",
        "required": true
      }
    ],
    "output": "One ad: intro text up to 150 characters, headline up to 70, description, button, image idea and audience by job title and company size.",
    "variations": 3,
    "picture": true
  },
  {
    "slug": "long-tail-keyword-generator",
    "name": "Long Tail Keyword Generator",
    "badge": "SEO",
    "badgeColor": "#4299e1",
    "description": "Finds longer, easier keywords from your main one.",
    "heroVideo": "/media/videos/Pinterest%2839%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "technical",
        "name": "Technical",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "content",
        "name": "Content",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "ranking",
        "name": "Rankings",
        "icon": "\ud83d\udcc8"
      }
    ],
    "tips": [
      {
        "title": "Include Target URL",
        "desc": "Provide the page URL for specific analysis."
      },
      {
        "title": "Add Keywords",
        "desc": "List your primary and secondary target keywords."
      },
      {
        "title": "Mention Competitors",
        "desc": "Name competitors for comparison insights."
      }
    ],
    "formFields": [
      {
        "name": "seedKeyword",
        "label": "Seed Keyword",
        "type": "text",
        "placeholder": "e.g. running shoes",
        "required": true
      },
      {
        "name": "count",
        "label": "Number of Keywords",
        "type": "select",
        "options": [
          "10",
          "25",
          "50",
          "100"
        ],
        "required": false
      },
      {
        "name": "intent",
        "label": "Search Intent",
        "type": "select",
        "options": [
          "Informational",
          "Transactional",
          "Commercial",
          "All"
        ],
        "required": false
      }
    ],
    "output": "The number of keywords asked in a table: keyword, intent and page title idea. No search volumes.",
    "variations": 1
  },
  {
    "slug": "market-research-summary",
    "name": "Market Research Summary",
    "badge": "Marketing",
    "badgeColor": "#ed64a6",
    "description": "Turns your notes into a clear market summary.",
    "heroVideo": "/media/videos/Pinterest%284%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "competitors",
        "name": "Competitors",
        "icon": "\ud83c\udfc6"
      },
      {
        "id": "trends",
        "name": "Trends",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "strategy",
        "name": "Strategy",
        "icon": "\ud83e\udde0"
      }
    ],
    "tips": [
      {
        "title": "Be Detailed",
        "desc": "Provide specific information for accurate Market Research Summary results."
      },
      {
        "title": "Set Clear Goals",
        "desc": "Define what success looks like for your task."
      },
      {
        "title": "Iterate Results",
        "desc": "Refine your input based on initial output."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your notes and question",
        "type": "textarea",
        "placeholder": "Paste survey answers, reviews or facts, and the decision you need to make.",
        "required": true
      }
    ],
    "output": "Answer to the question first; who buys and why; needs in order; competition from the notes; risks; what to find out next. Use only the notes given.",
    "variations": 1
  },
  {
    "slug": "marketing-ai-agents-hub",
    "name": "Marketing AI Agents Hub",
    "badge": "AI Agent",
    "badgeColor": "#0075ff",
    "description": "Helps you choose which marketing jobs to hand to AI.",
    "heroVideo": "/media/videos/Pinterest%2841%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "competitors",
        "name": "Competitors",
        "icon": "\ud83c\udfc6"
      },
      {
        "id": "trends",
        "name": "Trends",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "strategy",
        "name": "Strategy",
        "icon": "\ud83e\udde0"
      }
    ],
    "tips": [
      {
        "title": "Define the Task",
        "desc": "Be specific about what the AI should accomplish."
      },
      {
        "title": "Set Parameters",
        "desc": "Include constraints, limits, and success criteria."
      },
      {
        "title": "Provide Context",
        "desc": "Share background data for more accurate results."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your marketing week",
        "type": "textarea",
        "placeholder": "e.g. Shop owner: posts, replies, ads and newsletter take 12 hours.",
        "required": true
      }
    ],
    "output": "A table of job, AI or you, which tool type and why; three ready prompts to use today; what to check by hand.",
    "variations": 1
  },
  {
    "slug": "marketing-asset-library",
    "name": "Marketing Asset Library",
    "badge": "Marketing",
    "badgeColor": "#ed64a6",
    "description": "Lists the marketing files you need and how to name them.",
    "heroVideo": "/media/videos/Pinterest%2842%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "competitors",
        "name": "Competitors",
        "icon": "\ud83c\udfc6"
      },
      {
        "id": "trends",
        "name": "Trends",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "strategy",
        "name": "Strategy",
        "icon": "\ud83e\udde0"
      }
    ],
    "tips": [
      {
        "title": "Be Detailed",
        "desc": "Provide specific information for accurate Marketing Asset Library results."
      },
      {
        "title": "Set Clear Goals",
        "desc": "Define what success looks like for your task."
      },
      {
        "title": "Iterate Results",
        "desc": "Refine your input based on initial output."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Business and channels",
        "type": "textarea",
        "placeholder": "e.g. New gym, Instagram, flyers, website, Google profile.",
        "required": true
      }
    ],
    "output": "A table of asset, size or length, where used and priority; folder structure; naming pattern; the first five to make.",
    "variations": 1
  },
  {
    "slug": "marketing-budget-planner",
    "name": "Marketing Budget Planner",
    "badge": "Budget",
    "badgeColor": "#48bb78",
    "description": "Splits your marketing budget by channel, with reasons.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "allocation",
        "name": "Allocation",
        "icon": "\ud83d\udcb0"
      },
      {
        "id": "forecast",
        "name": "Forecast",
        "icon": "\ud83d\udd2e"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\udcb5"
      }
    ],
    "tips": [
      {
        "title": "Allocate 60/40",
        "desc": "Put 60% on proven channels, 40% on testing new ones."
      },
      {
        "title": "Plan Quarterly",
        "desc": "Quarterly planning allows for seasonal and performance adjustments."
      },
      {
        "title": "Track by Channel",
        "desc": "Measure ROI per channel to optimize allocation over time."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Marketing Plan",
        "type": "textarea",
        "placeholder": "e.g. $5,000 a month, online furniture, Google works, Instagram new.",
        "required": true
      },
      {
        "name": "totalBudget",
        "label": "Total Marketing Budget ($)",
        "type": "number",
        "placeholder": "20000",
        "required": true
      },
      {
        "name": "channels",
        "label": "Active Channels",
        "type": "text",
        "placeholder": "e.g. Google Ads, Meta Ads, LinkedIn, SEO",
        "required": false
      },
      {
        "name": "goal",
        "label": "Primary Goal",
        "type": "select",
        "options": [
          "Lead Generation",
          "Ecommerce Sales",
          "Brand Awareness",
          "App Installs",
          "Balanced"
        ],
        "required": false
      }
    ],
    "output": "A table of channel, amount, share and goal that adds up to the total; test money; rule for moving it after 30 days.",
    "variations": 1
  },
  {
    "slug": "marketing-calendar",
    "name": "Marketing Calendar",
    "badge": "Social Media",
    "badgeColor": "#e53e8c",
    "description": "Plans your content and campaigns by date.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "competitors",
        "name": "Competitors",
        "icon": "\ud83c\udfc6"
      },
      {
        "id": "trends",
        "name": "Trends",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "strategy",
        "name": "Strategy",
        "icon": "\ud83e\udde0"
      }
    ],
    "tips": [
      {
        "title": "Plan around events",
        "desc": "Map industry events, holidays, and trending moments into your calendar for timely, relevant content."
      },
      {
        "title": "Batch content creation",
        "desc": "Dedicate 1-2 days per month to creating all content, then schedule it across the calendar for consistency."
      },
      {
        "title": "Leave room for spontaneity",
        "desc": "Schedule 80% of content in advance, but leave 20% open for trending topics and real-time engagement."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Business & Content Strategy",
        "type": "textarea",
        "placeholder": "e.g. Florist, 3 posts a week, Mother's Day is the big one.",
        "required": true
      },
      {
        "name": "planningPeriod",
        "label": "Planning Period",
        "type": "select",
        "options": [
          "1 week",
          "2 weeks",
          "1 month",
          "3 months"
        ]
      },
      {
        "name": "channels",
        "label": "Channels to Include",
        "type": "select",
        "options": [
          "Instagram Only",
          "Instagram + Facebook",
          "All Social Channels",
          "Instagram + TikTok + YouTube"
        ]
      }
    ],
    "output": "A calendar table with date or week, channel, theme, format and call to action; key dates; what to prepare early.",
    "variations": 1
  },
  {
    "slug": "marketing-copy-generator",
    "name": "Marketing Copy Generator",
    "badge": "Marketing",
    "badgeColor": "#ed64a6",
    "description": "Writes copy for a page, flyer, ad or post.",
    "heroVideo": "/media/videos/Pinterest%2845%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Be Detailed",
        "desc": "Provide specific information for accurate Marketing Copy Generator results."
      },
      {
        "title": "Set Clear Goals",
        "desc": "Define what success looks like for your task."
      },
      {
        "title": "Iterate Results",
        "desc": "Refine your input based on initial output."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "What you need and the offer",
        "type": "textarea",
        "placeholder": "e.g. Flyer for a kids' swimming course, starts 4 March, $80.",
        "required": true
      }
    ],
    "output": "The finished copy for the format asked. Each variation uses a different angle.",
    "variations": 3
  },
  {
    "slug": "marketing-efficiency-software",
    "name": "Marketing Efficiency Software",
    "badge": "Marketing",
    "badgeColor": "#ed64a6",
    "description": "Finds where your marketing time and money leak.",
    "heroVideo": "/media/videos/Pinterest%2846%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "competitors",
        "name": "Competitors",
        "icon": "\ud83c\udfc6"
      },
      {
        "id": "trends",
        "name": "Trends",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "strategy",
        "name": "Strategy",
        "icon": "\ud83e\udde0"
      }
    ],
    "tips": [
      {
        "title": "Be Detailed",
        "desc": "Provide specific information for accurate Marketing Efficiency Software results."
      },
      {
        "title": "Set Clear Goals",
        "desc": "Define what success looks like for your task."
      },
      {
        "title": "Iterate Results",
        "desc": "Refine your input based on initial output."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Tasks, time, tools and cost",
        "type": "textarea",
        "placeholder": "e.g. 3 tools $180 a month, 6 hours on reports, 2 hours on posts.",
        "required": true
      }
    ],
    "output": "A table of item, cost or time, value and decision (keep, cut, join); total saved worked out from the input; what to do this week.",
    "variations": 1
  },
  {
    "slug": "marketing-kpi-dashboard",
    "name": "Marketing Kpi Dashboard",
    "badge": "Analytics",
    "badgeColor": "#805ad5",
    "description": "Chooses the few numbers you should watch and reads them.",
    "heroVideo": "/media/videos/Pinterest%2847%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "metrics",
        "name": "Metrics",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "insights",
        "name": "Insights",
        "icon": "\ud83d\udca1"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "Specify Time Range",
        "desc": "Define the date range for your analysis period."
      },
      {
        "title": "List Key Metrics",
        "desc": "Name the KPIs you care about most."
      },
      {
        "title": "Include Benchmarks",
        "desc": "Add industry benchmarks for comparison context."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Goal and current numbers",
        "type": "textarea",
        "placeholder": "e.g. Goal: 40 bookings. Visits 2,000, enquiries 60, bookings 22.",
        "required": true
      }
    ],
    "output": "A table of KPI, why, now, target and how to measure; rates worked out from the input; the number that needs work first.",
    "variations": 1
  },
  {
    "slug": "marketing-proposal-generator",
    "name": "Marketing Proposal Generator",
    "badge": "Marketing",
    "badgeColor": "#ed64a6",
    "description": "Writes a client proposal ready to send.",
    "heroVideo": "/media/videos/Pinterest%2848%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Be Detailed",
        "desc": "Provide specific information for accurate Marketing Proposal Generator results."
      },
      {
        "title": "Set Clear Goals",
        "desc": "Define what success looks like for your task."
      },
      {
        "title": "Iterate Results",
        "desc": "Refine your input based on initial output."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Client, problem, service and price",
        "type": "textarea",
        "placeholder": "e.g. Local gym, few sign-ups, we offer ads and landing page, $900 a month.",
        "required": true
      }
    ],
    "output": "Client's situation; goal; what you will do; timeline table; price as given; what is not included; next step. No invented results or references.",
    "variations": 1
  },
  {
    "slug": "marketing-software-hub",
    "name": "Marketing Software Hub",
    "badge": "Marketing",
    "badgeColor": "#ed64a6",
    "description": "Helps you pick marketing software for your needs.",
    "heroVideo": "/media/videos/Pinterest%2849%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "competitors",
        "name": "Competitors",
        "icon": "\ud83c\udfc6"
      },
      {
        "id": "trends",
        "name": "Trends",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "strategy",
        "name": "Strategy",
        "icon": "\ud83e\udde0"
      }
    ],
    "tips": [
      {
        "title": "Be Detailed",
        "desc": "Provide specific information for accurate Marketing Software Hub results."
      },
      {
        "title": "Set Clear Goals",
        "desc": "Define what success looks like for your task."
      },
      {
        "title": "Iterate Results",
        "desc": "Refine your input based on initial output."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Needs, budget and current tools",
        "type": "textarea",
        "placeholder": "e.g. Email and booking for a spa, under $50 a month, have Square.",
        "required": true
      }
    ],
    "output": "What you need and what you do not; a table of tool type, must-have features and options to look at; order to set up. Say that prices change and must be checked.",
    "variations": 1
  },
  {
    "slug": "marketing-team-collaboration",
    "name": "Marketing Team Collaboration",
    "badge": "Marketing",
    "badgeColor": "#ed64a6",
    "description": "Sets up who does what so nothing gets lost.",
    "heroVideo": "/media/videos/Pinterest%2850%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "competitors",
        "name": "Competitors",
        "icon": "\ud83c\udfc6"
      },
      {
        "id": "trends",
        "name": "Trends",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "strategy",
        "name": "Strategy",
        "icon": "\ud83e\udde0"
      }
    ],
    "tips": [
      {
        "title": "Be Detailed",
        "desc": "Provide specific information for accurate Marketing Team Collaboration results."
      },
      {
        "title": "Set Clear Goals",
        "desc": "Define what success looks like for your task."
      },
      {
        "title": "Iterate Results",
        "desc": "Refine your input based on initial output."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Team, tasks and problems",
        "type": "textarea",
        "placeholder": "e.g. 3 people, posts go out late, nobody owns ads.",
        "required": true
      }
    ],
    "output": "A table of task, owner, helper and deadline; weekly meeting plan in 15 minutes; approval steps; a brief template.",
    "variations": 1
  },
  {
    "slug": "meta-ai-comment-responder",
    "name": "Meta AI Comment Responder",
    "badge": "Facebook/Meta",
    "badgeColor": "#1877F2",
    "description": "Writes replies to the comments on your ads.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "creative",
        "name": "Creative",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Set response templates",
        "desc": "Create branded response templates for common questions about pricing, shipping, and availability."
      },
      {
        "title": "Hide, don't delete",
        "desc": "Hide negative comments instead of deleting them \u2014 deleted comments can trigger more negativity."
      },
      {
        "title": "Escalate smart",
        "desc": "Set rules to flag purchase-intent comments for immediate human follow-up."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Comments to answer",
        "type": "text",
        "placeholder": "Paste the comments, and facts such as price, delivery and opening hours.",
        "required": true
      },
      {
        "name": "responseMode",
        "label": "Response Mode",
        "type": "select",
        "options": [
          "Auto-Reply to Questions",
          "Hide Spam Only",
          "Sentiment Monitoring",
          "Full Moderation (Reply + Hide + Flag)"
        ]
      },
      {
        "name": "tone",
        "label": "Response Tone",
        "type": "select",
        "options": [
          "Professional",
          "Friendly & Casual",
          "Formal",
          "Match Brand Voice"
        ]
      }
    ],
    "output": "A table of comment, type (question, complaint, praise, spam) and ready reply under 40 words; which to hide; when to move to private message. Use only the facts given.",
    "variations": 1
  },
  {
    "slug": "meta-attribution-tool",
    "name": "Meta Attribution Tool",
    "badge": "Facebook/Meta",
    "badgeColor": "#1877F2",
    "description": "Explains which ads really bring sales, from your numbers.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "creative",
        "name": "Creative",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Look beyond last-click",
        "desc": "Multi-touch attribution reveals the true value of awareness campaigns that assist conversions downstream."
      },
      {
        "title": "Compare models",
        "desc": "Test different attribution models (first-touch, last-touch, linear, time-decay) to find the most accurate one."
      },
      {
        "title": "Extend windows",
        "desc": "Use 7-day click + 1-day view attribution windows for most e-commerce, 28-day for high-consideration purchases."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Results by campaign",
        "type": "text",
        "placeholder": "e.g. Ads Manager: 60 sales. Shop: 42 sales. Retargeting claims 40 of them.",
        "required": true
      },
      {
        "name": "model",
        "label": "Attribution Model",
        "type": "select",
        "options": [
          "Last Click",
          "First Click",
          "Linear",
          "Time Decay",
          "Position-Based",
          "Data-Driven"
        ]
      },
      {
        "name": "window",
        "label": "Attribution Window",
        "type": "select",
        "options": [
          "1-day click",
          "7-day click",
          "7-day click + 1-day view",
          "28-day click + 1-day view"
        ]
      }
    ],
    "output": "What the numbers can and cannot tell; a table of campaign, claimed result and how far to trust it; the gap worked out; a simple test to find the truth; budget advice until then.",
    "variations": 1
  },
  {
    "slug": "meta-audience-builder",
    "name": "Meta Audience Builder",
    "badge": "Facebook/Meta",
    "badgeColor": "#1877F2",
    "description": "Builds Facebook audiences you can set up today.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "creative",
        "name": "Creative",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Intersect interests",
        "desc": "Narrow audiences by requiring multiple interest matches \u2014 e.g., 'fitness' AND 'online shopping' \u2014 for higher intent."
      },
      {
        "title": "Layer demographics",
        "desc": "Add age, location, and income filters on top of interest targeting for maximum precision."
      },
      {
        "title": "Test lookalike percentages",
        "desc": "Start with 1% lookalikes for highest quality, then test 3-5% for more scale."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Target Customer Description",
        "type": "textarea",
        "placeholder": "e.g. Parents of toddlers in Chicago who buy organic food.",
        "required": true
      },
      {
        "name": "audienceType",
        "label": "Audience Type",
        "type": "select",
        "options": [
          "Interest-Based",
          "Lookalike",
          "Custom (Retargeting)",
          "Broad (Advantage+)",
          "Hybrid"
        ]
      },
      {
        "name": "size",
        "label": "Target Audience Size",
        "type": "select",
        "options": [
          "Narrow (100K-500K)",
          "Medium (500K-2M)",
          "Broad (2M-10M)",
          "Very Broad (10M+)"
        ]
      }
    ],
    "output": "Three audiences in a table: name, age and place, interests, exclusions, where in the funnel and first message. Say that interest names must be searched in Ads Manager because they change.",
    "variations": 1
  },
  {
    "slug": "meta-budget-optimizer",
    "name": "Meta Budget Optimizer",
    "badge": "Facebook/Meta",
    "badgeColor": "#1877F2",
    "description": "Moves your Meta budget to what works.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "creative",
        "name": "Creative",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Set min/max limits",
        "desc": "Define budget floors and ceilings per campaign so the optimizer can't overspend or starve any campaign."
      },
      {
        "title": "Use CBO wisely",
        "desc": "Campaign Budget Optimization works best with 3-5 ad sets \u2014 too many and Meta can't distribute efficiently."
      },
      {
        "title": "Review reallocation logs",
        "desc": "Check where budget was moved each day to understand patterns and refine your strategy."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Campaign results",
        "type": "textarea",
        "placeholder": "e.g. A: $50 a day, ROAS 4. B: $50 a day, ROAS 1.2. C: $20 a day, ROAS 5.",
        "required": true
      },
      {
        "name": "totalDailyBudget",
        "label": "Total Daily Budget ($)",
        "type": "number",
        "placeholder": "500"
      },
      {
        "name": "optimizationGoal",
        "label": "Optimization Goal",
        "type": "select",
        "options": [
          "Maximum ROAS",
          "Lowest CPA",
          "Maximum Conversions",
          "Balanced (ROAS + Volume)"
        ]
      }
    ],
    "output": "A table of campaign, now, new and reason that adds up to the daily budget; how fast to move it; when to undo it.",
    "variations": 1
  },
  {
    "slug": "meta-campaign-analyzer",
    "name": "Meta Campaign Analyzer",
    "badge": "Facebook/Meta",
    "badgeColor": "#1877F2",
    "description": "Analyses your Meta campaigns and finds the waste.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "creative",
        "name": "Creative",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Audit structure first",
        "desc": "Check for account fragmentation \u2014 too many campaigns competing against each other waste budget."
      },
      {
        "title": "Find waste",
        "desc": "Identify audiences, placements, and creatives consuming budget without generating conversions."
      },
      {
        "title": "Benchmark against industry",
        "desc": "Compare your CPA, CTR, and ROAS against industry averages to understand where you stand."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Campaign results and setup",
        "type": "textarea",
        "placeholder": "Paste spend, CTR, CPA, ROAS and frequency by campaign, plus audiences used.",
        "required": true
      },
      {
        "name": "analysisDepth",
        "label": "Analysis Depth",
        "type": "select",
        "options": [
          "Quick Audit (Top Issues)",
          "Standard Analysis",
          "Deep Dive (All Metrics)",
          "Competitive Benchmark"
        ]
      },
      {
        "name": "industry",
        "label": "Your Industry",
        "type": "select",
        "options": [
          "E-commerce",
          "SaaS",
          "Lead Gen",
          "App Install",
          "Local Business",
          "Agency"
        ]
      }
    ],
    "output": "Verdict; a table of campaign, finding and action; money spent without results, added up; one scaling chance; order of fixes.",
    "variations": 1
  },
  {
    "slug": "meta-comment-manager",
    "name": "Meta Comment Manager",
    "badge": "Facebook/Meta",
    "badgeColor": "#1877F2",
    "description": "Sets rules and replies for comments on your ads.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "creative",
        "name": "Creative",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Create keyword rules",
        "desc": "Auto-hide comments containing spam keywords, competitor names, or offensive language."
      },
      {
        "title": "Prioritize purchase intent",
        "desc": "Flag comments asking about pricing, availability, and shipping for immediate response."
      },
      {
        "title": "Track sentiment trends",
        "desc": "Monitor comment sentiment over time \u2014 sudden negativity may indicate product or creative issues."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your business and typical comments",
        "type": "text",
        "placeholder": "e.g. Online shoe shop: \"scam?\", \"price?\", \"late delivery\", spam links.",
        "required": true
      },
      {
        "name": "moderationLevel",
        "label": "Moderation Level",
        "type": "select",
        "options": [
          "Light (Spam Only)",
          "Moderate (Spam + Negative)",
          "Strict (All Comments Reviewed)",
          "Custom Rules"
        ]
      },
      {
        "name": "autoReply",
        "label": "Auto-Reply",
        "type": "select",
        "options": [
          "Disabled",
          "Questions Only",
          "All Positive Comments",
          "All Comments"
        ]
      }
    ],
    "output": "A table of comment type, action and ready reply; words to put on the hidden list; when to escalate; daily ten-minute routine.",
    "variations": 1
  },
  {
    "slug": "meta-conversion-tracker",
    "name": "Meta Conversion Tracker",
    "badge": "Facebook/Meta",
    "badgeColor": "#1877F2",
    "description": "Plans your Pixel events so sales are counted right.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "creative",
        "name": "Creative",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Deduplicate events",
        "desc": "Ensure browser Pixel and server-side CAPI events share the same event_id to prevent double-counting."
      },
      {
        "title": "Track micro-conversions",
        "desc": "Beyond purchases, track AddToCart, ViewContent, and InitiateCheckout for richer optimization signals."
      },
      {
        "title": "Test with diagnostics",
        "desc": "Use Meta's Event Manager diagnostics to verify events fire correctly before scaling campaigns."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Website and what counts as success",
        "type": "text",
        "placeholder": "e.g. Shopify store, want purchases and newsletter sign-ups tracked.",
        "required": true
      },
      {
        "name": "trackingType",
        "label": "Tracking Setup",
        "type": "select",
        "options": [
          "Browser Pixel Only",
          "Conversions API Only",
          "Pixel + CAPI (Recommended)",
          "Custom Events"
        ]
      },
      {
        "name": "eventPriority",
        "label": "Priority Events",
        "type": "select",
        "options": [
          "E-commerce (Purchase, ATC, IC)",
          "Lead Gen (Lead, CompleteReg)",
          "App (Install, AppEvent)",
          "Custom Events"
        ]
      }
    ],
    "output": "A table of event, when it fires and values to send; setup steps for the platform given; how to avoid double counting; how to test in Events Manager.",
    "variations": 1
  },
  {
    "slug": "meta-creative-studio",
    "name": "Meta Creative Studio",
    "badge": "Facebook/Meta",
    "badgeColor": "#1877F2",
    "description": "Creates full ad concepts for Meta formats.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "creative",
        "name": "Creative",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Design for format",
        "desc": "Create separate creatives for Feed (1:1), Stories (9:16), and Reels (9:16) \u2014 never use one size for all."
      },
      {
        "title": "Test visual hooks",
        "desc": "The first 3 seconds determine if someone watches \u2014 test different opening frames for video ads."
      },
      {
        "title": "Use AI suggestions",
        "desc": "Let AI recommend color schemes, text overlays, and CTA placement based on top-performing industry ads."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Product/Brand Description",
        "type": "textarea",
        "placeholder": "e.g. Cold brew in cans, young and bold, launch in summer.",
        "required": true
      },
      {
        "name": "creativeFormat",
        "label": "Creative Format",
        "type": "select",
        "options": [
          "Single Image (Feed)",
          "Carousel",
          "Collection"
        ]
      },
      {
        "name": "style",
        "label": "Creative Style",
        "type": "select",
        "options": [
          "Lifestyle Photography",
          "Product Showcase",
          "User-Generated Content",
          "Bold Typography",
          "Minimal & Clean"
        ]
      }
    ],
    "output": "One concept: idea, format, scene or frames, words on the image, primary text, headline up to 40 characters and button. Each variation is a different concept.",
    "variations": 3,
    "picture": true
  },
  {
    "slug": "meta-description-generator",
    "name": "Meta Description Generator",
    "badge": "SEO",
    "badgeColor": "#4299e1",
    "description": "Writes search descriptions that earn the click.",
    "heroVideo": "/media/videos/Pinterest%289%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "creative",
        "name": "Creative",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Include Target URL",
        "desc": "Provide the page URL for specific analysis."
      },
      {
        "title": "Add Keywords",
        "desc": "List your primary and secondary target keywords."
      },
      {
        "title": "Mention Competitors",
        "desc": "Name competitors for comparison insights."
      }
    ],
    "formFields": [
      {
        "name": "pageTitle",
        "label": "Page Title",
        "type": "text",
        "placeholder": "Your page title",
        "required": true
      },
      {
        "name": "pageContent",
        "label": "Page Content Summary",
        "type": "textarea",
        "placeholder": "Brief description of your page content",
        "required": true
      },
      {
        "name": "targetKeyword",
        "label": "Target Keyword",
        "type": "text",
        "placeholder": "e.g. best CRM software",
        "required": false
      }
    ],
    "output": "One meta description of 140-155 characters with the keyword and a reason to click, followed by its character count.",
    "variations": 3
  },
  {
    "slug": "meta-placement-optimizer",
    "name": "Meta Placement Optimizer",
    "badge": "Facebook/Meta",
    "badgeColor": "#1877F2",
    "description": "Decides which Meta placements to keep.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "creative",
        "name": "Creative",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Don't use all placements blindly",
        "desc": "Advantage+ placements work for some, but manual placement selection often delivers better ROI."
      },
      {
        "title": "Check placement reports",
        "desc": "Review performance by placement weekly \u2014 Reels and Stories often have different CPA than Feed."
      },
      {
        "title": "Customize by format",
        "desc": "Use vertical video for Stories/Reels and square images for Feed for optimal user experience."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Results by placement",
        "type": "text",
        "placeholder": "e.g. Feed: $200, 10 sales. Reels: $150, 9 sales. Audience Network: $90, 0 sales.",
        "required": true
      },
      {
        "name": "placementStrategy",
        "label": "Placement Strategy",
        "type": "select",
        "options": [
          "Advantage+ (Automatic)",
          "Manual Selection",
          "Performance Analysis",
          "A/B Test Placements"
        ]
      },
      {
        "name": "platform",
        "label": "Platform Focus",
        "type": "select",
        "options": [
          "Facebook + Instagram (All)",
          "Facebook Only",
          "Instagram Only",
          "Audience Network Included"
        ]
      }
    ],
    "output": "A table of placement, spend, sales, CPA and decision; creative to make for the best one; how to set it in Ads Manager; when to check again.",
    "variations": 1
  },
  {
    "slug": "microsoft-ads-grader",
    "name": "Microsoft Ads Grader",
    "badge": "Grader",
    "badgeColor": "#38a169",
    "description": "Grades your Microsoft Ads from your numbers.",
    "heroVideo": "/media/videos/Social%20Media%20Markeitn.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "analysis",
        "name": "Analysis",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "scoring",
        "name": "Scoring",
        "icon": "\u2b50"
      },
      {
        "id": "recommendations",
        "name": "Fixes",
        "icon": "\ud83d\udd27"
      }
    ],
    "tips": [
      {
        "title": "Provide Full URL",
        "desc": "Include your complete website or account URL for thorough analysis."
      },
      {
        "title": "Compare Competitors",
        "desc": "Add competitor URLs to benchmark your performance."
      },
      {
        "title": "Track Over Time",
        "desc": "Run monthly to track improvement progress."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your numbers and setup",
        "type": "textarea",
        "placeholder": "e.g. $600 a month, 15 leads, imported from Google, partner network on.",
        "required": true
      }
    ],
    "output": "A table of area, finding, grade A-F and fix; overall grade; settings that often go wrong after an import; top three fixes.",
    "variations": 1
  },
  {
    "slug": "multi-channel-attribution",
    "name": "Multi Channel Attribution",
    "badge": "ROI & Attribution",
    "badgeColor": "#805ad5",
    "description": "Compares how each channel helps a sale.",
    "heroVideo": "/media/videos/Social%20Media%20Templates%20%282%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "analysis",
        "name": "Analysis",
        "icon": "\ud83d\udd0e"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "report",
        "name": "Report",
        "icon": "\ud83d\udccb"
      }
    ],
    "tips": [
      {
        "title": "Specify Time Range",
        "desc": "Define the date range for your analysis period."
      },
      {
        "title": "List Key Metrics",
        "desc": "Name the KPIs you care about most."
      },
      {
        "title": "Include Benchmarks",
        "desc": "Add industry benchmarks for comparison context."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Sales and paths",
        "type": "textarea",
        "placeholder": "e.g. 100 sales: 50 last click Google, 30 email, 20 Facebook. Many start on Facebook.",
        "required": true
      }
    ],
    "output": "The same sales in a table under last click, first click and equal split where the data allows; what changes; which channel is undervalued; what to track to know more.",
    "variations": 1
  },
  {
    "slug": "multi-platform-campaign-hub",
    "name": "Multi Platform Campaign Hub",
    "badge": "Campaign",
    "badgeColor": "#dd6b20",
    "description": "Compares your ad platforms side by side and splits the work.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "setup",
        "name": "Setup",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "monitor",
        "name": "Monitor",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Don't Copy Settings Directly",
        "desc": "Each platform has different auction dynamics and audiences."
      },
      {
        "title": "Unified Tracking",
        "desc": "Use UTM parameters consistently across all platforms."
      },
      {
        "title": "Compare Incrementally",
        "desc": "Some platforms drive assisted conversions for others."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Multi-Platform Setup",
        "type": "textarea",
        "placeholder": "e.g. Google: $2,000, 60 leads. Microsoft: $400, 18 leads.",
        "required": true
      },
      {
        "name": "platforms",
        "label": "Active Platforms",
        "type": "text",
        "placeholder": "e.g. Google Ads, Microsoft Ads, Meta Ads",
        "required": true
      },
      {
        "name": "goal",
        "label": "Cross-Platform Goal",
        "type": "select",
        "options": [
          "Unified Reporting",
          "Budget Optimization",
          "Campaign Sync",
          "Performance Comparison",
          "All"
        ],
        "required": false
      }
    ],
    "output": "A table of platform, spend, result, CPA and role; budget change that keeps the total; what to copy between platforms and what not; weekly routine.",
    "variations": 1
  },
  {
    "slug": "negative-keyword-audit",
    "name": "Negative Keyword Audit",
    "badge": "Audit",
    "badgeColor": "#38a169",
    "description": "Finds missing and harmful negative keywords.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "analysis",
        "name": "Analysis",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "scoring",
        "name": "Scoring",
        "icon": "\u2b50"
      },
      {
        "id": "recommendations",
        "name": "Fixes",
        "icon": "\ud83d\udd27"
      }
    ],
    "tips": [
      {
        "title": "Check for Conflicts",
        "desc": "Negative keywords can accidentally block your target keywords."
      },
      {
        "title": "Review Weekly",
        "desc": "New irrelevant search terms appear constantly."
      },
      {
        "title": "Use Shared Lists",
        "desc": "Account-level negative lists prevent duplication across campaigns."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Negative Keywords & Search Terms",
        "type": "textarea",
        "placeholder": "Paste search terms with cost, and your current negatives.",
        "required": true
      },
      {
        "name": "focus",
        "label": "Audit Focus",
        "type": "select",
        "options": [
          "Find Missing Negatives",
          "Check for Conflicts",
          "Review Match Types",
          "Full Audit"
        ],
        "required": true
      },
      {
        "name": "spend",
        "label": "Monthly Spend ($)",
        "type": "number",
        "placeholder": "5000",
        "required": false
      }
    ],
    "output": "Negatives to add in a table with match type and reason; negatives that may block buyers; a copy-ready list; money saved, added up only from costs given.",
    "variations": 1
  },
  {
    "slug": "on-page-seo-checker",
    "name": "On Page SEO Checker",
    "badge": "Audit",
    "badgeColor": "#38a169",
    "description": "Checks page titles, headings and text you paste.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "analysis",
        "name": "Analysis",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "scoring",
        "name": "Scoring",
        "icon": "\u2b50"
      },
      {
        "id": "recommendations",
        "name": "Fixes",
        "icon": "\ud83d\udd27"
      }
    ],
    "tips": [
      {
        "title": "Match Keywords in H1",
        "desc": "Your main headline should include the target keyword naturally."
      },
      {
        "title": "Check Mobile Score",
        "desc": "Google prioritizes mobile experience for Quality Score."
      },
      {
        "title": "Speed Matters",
        "desc": "Aim for < 2.5 second Largest Contentful Paint (LCP)."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Page address and text",
        "type": "textarea",
        "placeholder": "Paste the title, headings and main text, with the keyword.",
        "required": true
      },
      {
        "name": "url",
        "label": "Primary URL",
        "type": "text",
        "placeholder": "https://yoursite.com/page",
        "required": true
      },
      {
        "name": "keywords",
        "label": "Target Keywords",
        "type": "text",
        "placeholder": "Keywords you want this page to rank/convert for",
        "required": false
      }
    ],
    "output": "A table of item, now, problem and better version for title, description, headings, keyword use and links; rewritten title and description; what was not checked, such as speed.",
    "variations": 1
  },
  {
    "slug": "optimization-software-suite",
    "name": "Optimization Software Suite",
    "badge": "Marketing",
    "badgeColor": "#ed64a6",
    "description": "Gives you one optimization plan for site, ads and email.",
    "heroVideo": "/media/videos/Swipe%20up%20to%20discover%20how%20AI-powered%20analytics%20is%20revolutionizing.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "configure",
        "name": "Configure",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "generate",
        "name": "Generate",
        "icon": "\u26a1"
      },
      {
        "id": "results",
        "name": "Results",
        "icon": "\ud83d\udccb"
      }
    ],
    "tips": [
      {
        "title": "Be Detailed",
        "desc": "Provide specific information for accurate Optimization Software Suite results."
      },
      {
        "title": "Set Clear Goals",
        "desc": "Define what success looks like for your task."
      },
      {
        "title": "Iterate Results",
        "desc": "Refine your input based on initial output."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your results today",
        "type": "textarea",
        "placeholder": "e.g. Site converts 1%, ads CPA $50, email opens 18%.",
        "required": true
      }
    ],
    "output": "The weakest channel and why; a table of fix, effect and effort; first week step by step.",
    "variations": 1
  },
  {
    "slug": "paragraph-expander",
    "name": "Paragraph Expander",
    "badge": "Text Editing",
    "badgeColor": "#38b2ac",
    "description": "Makes a short paragraph fuller without padding.",
    "heroVideo": "/media/videos/The%20future%20of%20business%20modeling%20is%20here.%20Turn%20your%20ideas%20into%20in%20%281%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "transform",
        "name": "Transform",
        "icon": "\ud83d\udd04"
      },
      {
        "id": "style",
        "name": "Style",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "Paste Original Text",
        "desc": "Include the exact text you want transformed."
      },
      {
        "title": "Set Target Tone",
        "desc": "Choose formal, casual, or technical style."
      },
      {
        "title": "Specify Audience",
        "desc": "Mention who will read it for appropriate level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your paragraph",
        "type": "textarea",
        "placeholder": "Paste it, and say what to add: example, reason or detail.",
        "required": true
      }
    ],
    "output": "The expanded paragraph only, with the same meaning and no invented facts.",
    "variations": 3
  },
  {
    "slug": "paragraph-improver",
    "name": "Paragraph Improver",
    "badge": "Text Editing",
    "badgeColor": "#38b2ac",
    "description": "Makes a paragraph clearer and stronger.",
    "heroVideo": "/media/videos/The%20future%20of%20business%20modeling%20is%20here.%20Turn%20your%20ideas%20into%20in%20%282%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "transform",
        "name": "Transform",
        "icon": "\ud83d\udd04"
      },
      {
        "id": "style",
        "name": "Style",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "Paste Original Text",
        "desc": "Include the exact text you want transformed."
      },
      {
        "title": "Set Target Tone",
        "desc": "Choose formal, casual, or technical style."
      },
      {
        "title": "Specify Audience",
        "desc": "Mention who will read it for appropriate level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your paragraph",
        "type": "textarea",
        "placeholder": "Paste it, and say who reads it.",
        "required": true
      }
    ],
    "output": "The improved paragraph; then the two main changes in one line each.",
    "variations": 3
  },
  {
    "slug": "paragraph-rewriter",
    "name": "Paragraph Rewriter",
    "badge": "Text Editing",
    "badgeColor": "#38b2ac",
    "description": "Says the same thing in different words.",
    "heroVideo": "/media/videos/The%20future%20of%20business%20modeling%20is%20here.%20Turn%20your%20ideas%20into%20in.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Define Your Topic",
        "desc": "Be specific about the subject for focused content."
      },
      {
        "title": "Set Target Length",
        "desc": "Specify word count for appropriate depth."
      },
      {
        "title": "Know Your Reader",
        "desc": "Describe your audience for the right tone and level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your paragraph",
        "type": "textarea",
        "placeholder": "Paste the paragraph here.",
        "required": true
      }
    ],
    "output": "The rewritten paragraph only, same meaning and facts.",
    "variations": 3
  },
  {
    "slug": "paragraph-shortener",
    "name": "Paragraph Shortener",
    "badge": "Text Editing",
    "badgeColor": "#38b2ac",
    "description": "Cuts a paragraph to its point.",
    "heroVideo": "/media/videos/We%20harness%20artificial%20intelligence%20to%20analyze%20complex%20data%20predi%20%281%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "transform",
        "name": "Transform",
        "icon": "\ud83d\udd04"
      },
      {
        "id": "style",
        "name": "Style",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "Paste Original Text",
        "desc": "Include the exact text you want transformed."
      },
      {
        "title": "Set Target Tone",
        "desc": "Choose formal, casual, or technical style."
      },
      {
        "title": "Specify Audience",
        "desc": "Mention who will read it for appropriate level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your paragraph",
        "type": "textarea",
        "placeholder": "Paste it, and give a word limit if you have one.",
        "required": true
      }
    ],
    "output": "The shortened paragraph only, no longer than half unless a limit is given.",
    "variations": 3
  },
  {
    "slug": "paragraph-simplifier",
    "name": "Paragraph Simplifier",
    "badge": "Text Editing",
    "badgeColor": "#38b2ac",
    "description": "Turns a hard paragraph into plain words.",
    "heroVideo": "/media/videos/We%20harness%20artificial%20intelligence%20to%20analyze%20complex%20data%20predi%20%2810%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "transform",
        "name": "Transform",
        "icon": "\ud83d\udd04"
      },
      {
        "id": "style",
        "name": "Style",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "Paste Original Text",
        "desc": "Include the exact text you want transformed."
      },
      {
        "title": "Set Target Tone",
        "desc": "Choose formal, casual, or technical style."
      },
      {
        "title": "Specify Audience",
        "desc": "Mention who will read it for appropriate level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your paragraph",
        "type": "textarea",
        "placeholder": "Paste it here.",
        "required": true
      }
    ],
    "output": "The paragraph in short sentences and everyday words, with every fact kept.",
    "variations": 3
  },
  {
    "slug": "performance-auto-alerts",
    "name": "Performance Auto Alerts",
    "badge": "Analytics",
    "badgeColor": "#805ad5",
    "description": "Writes alert rules for your key numbers.",
    "heroVideo": "/media/videos/We%20harness%20artificial%20intelligence%20to%20analyze%20complex%20data%20predi%20%282%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "metrics",
        "name": "Metrics",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "insights",
        "name": "Insights",
        "icon": "\ud83d\udca1"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "Specify Time Range",
        "desc": "Define the date range for your analysis period."
      },
      {
        "title": "List Key Metrics",
        "desc": "Name the KPIs you care about most."
      },
      {
        "title": "Include Benchmarks",
        "desc": "Add industry benchmarks for comparison context."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Numbers and normal range",
        "type": "textarea",
        "placeholder": "e.g. CPA usually $25-35, spend $100 a day, 12 leads a day.",
        "required": true
      }
    ],
    "output": "A table of metric, warning limit, serious limit, how often and what to do; limits worked out from the range given; where to set them up. Say that this tool writes the rules and does not watch the account.",
    "variations": 1
  },
  {
    "slug": "performance-forecasting",
    "name": "Performance Forecasting",
    "badge": "Analytics",
    "badgeColor": "#805ad5",
    "description": "Projects your next months from past numbers.",
    "heroVideo": "/media/videos/We%20harness%20artificial%20intelligence%20to%20analyze%20complex%20data%20predi%20%283%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "metrics",
        "name": "Metrics",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "insights",
        "name": "Insights",
        "icon": "\ud83d\udca1"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "Specify Time Range",
        "desc": "Define the date range for your analysis period."
      },
      {
        "title": "List Key Metrics",
        "desc": "Name the KPIs you care about most."
      },
      {
        "title": "Include Benchmarks",
        "desc": "Add industry benchmarks for comparison context."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Results by month",
        "type": "textarea",
        "placeholder": "e.g. Jan: $2k spend, 40 sales. Feb: $2.5k, 52. Mar: $3k, 55.",
        "required": true
      }
    ],
    "output": "Trend with the maths; low, expected and high case for the next three months in a table, labelled as estimates; what could change it; what to do in each case.",
    "variations": 1
  },
  {
    "slug": "performance-intelligence-dashboard",
    "name": "Performance Intelligence Dashboard",
    "badge": "Analytics",
    "badgeColor": "#805ad5",
    "description": "Explains what your numbers are telling you.",
    "heroVideo": "/media/videos/We%20harness%20artificial%20intelligence%20to%20analyze%20complex%20data%20predi%20%284%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "metrics",
        "name": "Metrics",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "insights",
        "name": "Insights",
        "icon": "\ud83d\udca1"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "Specify Time Range",
        "desc": "Define the date range for your analysis period."
      },
      {
        "title": "List Key Metrics",
        "desc": "Name the KPIs you care about most."
      },
      {
        "title": "Include Benchmarks",
        "desc": "Add industry benchmarks for comparison context."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your numbers",
        "type": "textarea",
        "placeholder": "Paste this period and the last one: spend, clicks, leads, sales.",
        "required": true
      }
    ],
    "output": "A table with the change per metric; three insights, each with what happened, likely reason and action; one thing to watch.",
    "variations": 1
  },
  {
    "slug": "pinterest-ad-generator",
    "name": "Pinterest Ad Generator",
    "badge": "Pinterest",
    "badgeColor": "#E60023",
    "description": "Writes Pinterest ads and pin ideas.",
    "heroVideo": "/media/videos/We%20harness%20artificial%20intelligence%20to%20analyze%20complex%20data%20predi%20%286%29.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Name Your Platform",
        "desc": "Specify which social platform for optimized output."
      },
      {
        "title": "Describe Your Brand",
        "desc": "Share your brand voice for consistent messaging."
      },
      {
        "title": "Include Context",
        "desc": "Mention the occasion, trend, or campaign theme."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Product and who plans with it",
        "type": "textarea",
        "placeholder": "e.g. Wedding table decor, brides six months ahead.",
        "required": true
      }
    ],
    "output": "One pin: picture idea in 2:3, words on the pin, title up to 100 characters, description up to 500 and keywords.",
    "variations": 3,
    "picture": true
  },
  {
    "slug": "placement-audit",
    "name": "Placement Audit",
    "badge": "Audit",
    "badgeColor": "#38a169",
    "description": "Finds Display and YouTube placements that waste money.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "analysis",
        "name": "Analysis",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "scoring",
        "name": "Scoring",
        "icon": "\u2b50"
      },
      {
        "id": "recommendations",
        "name": "Fixes",
        "icon": "\ud83d\udd27"
      }
    ],
    "tips": [
      {
        "title": "Check Mobile Apps",
        "desc": "Mobile app placements often have accidental clicks and low conversions."
      },
      {
        "title": "Exclude Kids Content",
        "desc": "Children's content gets clicks but zero conversions for most businesses."
      },
      {
        "title": "Review Monthly",
        "desc": "New low-quality placements appear constantly on Display Network."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Placement Data",
        "type": "textarea",
        "placeholder": "Paste placement, cost, clicks and conversions.",
        "required": true
      },
      {
        "name": "campaignType",
        "label": "Campaign Type",
        "type": "select",
        "options": [
          "Display Network",
          "YouTube",
          "Discovery",
          "Performance Max",
          "All"
        ],
        "required": true
      },
      {
        "name": "concern",
        "label": "Main Concern",
        "type": "select",
        "options": [
          "Low-Quality Placements",
          "Brand Safety",
          "Wasted Spend",
          "Bot Traffic",
          "Full Audit"
        ],
        "required": false
      }
    ],
    "output": "A table of placement, result and decision; an exclusion list ready to copy; types of placement to block; money spent without a conversion, added up.",
    "variations": 1
  },
  {
    "slug": "placement-optimization",
    "name": "Placement Optimization",
    "badge": "PPC Optimization",
    "badgeColor": "#FBBC05",
    "description": "Chooses better places for your Display and video ads.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "performance",
        "name": "Performance",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\udd27"
      }
    ],
    "tips": [
      {
        "title": "Use Managed Placements",
        "desc": "Hand-picked placements outperform automatic targeting."
      },
      {
        "title": "Exclude Mobile Games",
        "desc": "Gaming apps generate accidental clicks\u2014exclude by default."
      },
      {
        "title": "Test Placement Categories",
        "desc": "Group placements by topic to find which categories convert best."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Placement Strategy",
        "type": "textarea",
        "placeholder": "e.g. Travel bags, Display $500, most clicks from mobile games.",
        "required": true
      },
      {
        "name": "goal",
        "label": "Optimization Goal",
        "type": "select",
        "options": [
          "Find Best Placements",
          "Exclude Bad Placements",
          "Build Custom Lists",
          "Improve Conversion Rate",
          "Full Optimization"
        ],
        "required": true
      },
      {
        "name": "budget",
        "label": "Display/Video Budget ($)",
        "type": "number",
        "placeholder": "2000",
        "required": false
      }
    ],
    "output": "Places and topics to target in a table with reason; exclusions; ad format per place; how to judge after two weeks.",
    "variations": 1
  },
  {
    "slug": "podcast-script-writer",
    "name": "Podcast Script Writer",
    "badge": "Content Writing",
    "badgeColor": "#01b574",
    "description": "Writes a podcast episode script.",
    "heroVideo": "/media/videos/We%20harness%20artificial%20intelligence%20to%20analyze%20complex%20data%20predi.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Define Your Topic",
        "desc": "Be specific about the subject for focused content."
      },
      {
        "title": "Set Target Length",
        "desc": "Specify word count for appropriate depth."
      },
      {
        "title": "Know Your Reader",
        "desc": "Describe your audience for the right tone and level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Topic, length and host style",
        "type": "textarea",
        "placeholder": "e.g. 10 minutes, one host, how I priced my first product.",
        "required": true
      },
      {
        "name": "tone",
        "label": "Tone of Voice",
        "type": "select",
        "options": [
          "Professional",
          "Casual",
          "Friendly",
          "Formal",
          "Persuasive"
        ],
        "required": false
      },
      {
        "name": "wordCount",
        "label": "Word Count",
        "type": "number",
        "placeholder": "500",
        "required": false
      }
    ],
    "output": "Title; opening hook; intro; segments with spoken text and time marks; closing with call to action; show notes.",
    "variations": 1
  },
  {
    "slug": "post-scheduler",
    "name": "Post Scheduler",
    "badge": "Social Media",
    "badgeColor": "#e53e8c",
    "description": "Plans when to post what you wrote, with a version per platform.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "create",
        "name": "Create",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "schedule",
        "name": "Schedule",
        "icon": "\ud83d\udcc5"
      },
      {
        "id": "analytics",
        "name": "Analytics",
        "icon": "\ud83d\udcc8"
      }
    ],
    "tips": [
      {
        "title": "Use AI timing",
        "desc": "Let AI analyze your historical data to find the exact posting times when your followers are most active."
      },
      {
        "title": "Queue a week ahead",
        "desc": "Always maintain at least 7 days of scheduled content to ensure consistency even when you're busy."
      },
      {
        "title": "Preview before scheduling",
        "desc": "Check how posts look on mobile before scheduling \u2014 formatting issues are common across platforms."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Post Content",
        "type": "textarea",
        "placeholder": "Paste the post, or say what it is about. Tell us your country.",
        "required": true
      },
      {
        "name": "platforms",
        "label": "Platforms",
        "type": "select",
        "options": [
          "Instagram",
          "Facebook",
          "TikTok",
          "LinkedIn",
          "Twitter/X",
          "All Platforms"
        ]
      },
      {
        "name": "timing",
        "label": "Posting Time",
        "type": "select",
        "options": [
          "AI Optimal Time",
          "Morning (8-10am)",
          "Lunch (11am-1pm)",
          "Afternoon (3-5pm)",
          "Evening (7-9pm)",
          "Custom Time"
        ]
      }
    ],
    "output": "A table of platform, day and time to try, and why; the post adapted for each platform; how to find your own best time. Say that it plans and does not publish.",
    "variations": 1
  },
  {
    "slug": "press-release-generator",
    "name": "Press Release Generator",
    "badge": "Content Writing",
    "badgeColor": "#01b574",
    "description": "Writes a press release editors can use.",
    "heroVideo": "/media/videos/artificial-intelligence-animation-with-machine-lea-2025-12-09-01-59-12-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Define Your Topic",
        "desc": "Be specific about the subject for focused content."
      },
      {
        "title": "Set Target Length",
        "desc": "Specify word count for appropriate depth."
      },
      {
        "title": "Know Your Reader",
        "desc": "Describe your audience for the right tone and level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "The news",
        "type": "textarea",
        "placeholder": "e.g. We open a second bike shop in Ghent on 3 May, 6 new jobs, test rides all day.",
        "required": true
      },
      {
        "name": "tone",
        "label": "Tone of Voice",
        "type": "select",
        "options": [
          "Professional",
          "Casual",
          "Friendly",
          "Formal",
          "Persuasive"
        ],
        "required": false
      },
      {
        "name": "wordCount",
        "label": "Word Count",
        "type": "number",
        "placeholder": "500",
        "required": false
      }
    ],
    "output": "Headline; place and date; first paragraph with who, what, when, where and why; details; [add quote from name and title]; about the company; contact line.",
    "variations": 1
  },
  {
    "slug": "product-description-writer",
    "name": "Product Description Writer",
    "badge": "Copywriting",
    "badgeColor": "#01b574",
    "description": "Writes product descriptions that sell.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Define Your Topic",
        "desc": "Be specific about the subject for focused content."
      },
      {
        "title": "Set Target Length",
        "desc": "Specify word count for appropriate depth."
      },
      {
        "title": "Know Your Reader",
        "desc": "Describe your audience for the right tone and level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Product facts",
        "type": "textarea",
        "placeholder": "e.g. Linen apron, two pockets, washable, 4 colours, $38, for home cooks.",
        "required": true
      },
      {
        "name": "tone",
        "label": "Tone of Voice",
        "type": "select",
        "options": [
          "Professional",
          "Casual",
          "Friendly",
          "Formal",
          "Persuasive"
        ],
        "required": false
      },
      {
        "name": "wordCount",
        "label": "Word Count",
        "type": "number",
        "placeholder": "500",
        "required": false
      }
    ],
    "output": "One description: opening line for the buyer, short paragraph on benefits, five bullets from the facts given, and a closing line. No invented features.",
    "variations": 3
  },
  {
    "slug": "product-feed-optimizer",
    "name": "Product Feed Optimizer",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Improves product titles and details for shopping ads.",
    "heroVideo": "/media/videos/innovative-marketing-strategies-with-digital-adver-2025-12-18-01-06-38-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "catalog",
        "name": "Catalog",
        "icon": "\ud83d\uded2"
      },
      {
        "id": "pricing",
        "name": "Pricing",
        "icon": "\ud83d\udcb2"
      },
      {
        "id": "promote",
        "name": "Promote",
        "icon": "\ud83d\udce3"
      }
    ],
    "tips": [
      {
        "title": "Name Your Products",
        "desc": "List the products or categories to focus on."
      },
      {
        "title": "Set Revenue Goals",
        "desc": "Include sales targets for strategy alignment."
      },
      {
        "title": "Describe Your Store",
        "desc": "Share your niche and customer type."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Products from your feed",
        "type": "textarea",
        "placeholder": "Paste title, brand, colour, size, material and price for a few products.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Product/Brand Name",
        "type": "text",
        "placeholder": "Your product or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Target Market",
        "type": "text",
        "placeholder": "Who is your ideal customer?",
        "required": false
      }
    ],
    "output": "A table of old title, new title up to 150 characters with key facts first, and missing details; the title pattern to use for the rest; other feed fields to fix.",
    "variations": 1
  },
  {
    "slug": "product-launch-email-sequence",
    "name": "Product Launch Email Sequence",
    "badge": "Email",
    "badgeColor": "#d69e2e",
    "description": "Writes the emails for your launch.",
    "heroVideo": "/media/videos/new_media_0630.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "compose",
        "name": "Compose",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "personalize",
        "name": "Personalize",
        "icon": "\ud83d\udc64"
      },
      {
        "id": "sequence",
        "name": "Sequence",
        "icon": "\ud83d\udce8"
      }
    ],
    "tips": [
      {
        "title": "Know Your Recipient",
        "desc": "Describe who you are writing to for personalization."
      },
      {
        "title": "State Your Goal",
        "desc": "Define the email purpose: sell, inform, or follow up."
      },
      {
        "title": "Keep It Short",
        "desc": "Best emails are 50-125 words for optimal engagement."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Product, date and offer",
        "type": "textarea",
        "placeholder": "e.g. New online course, opens 10 May, $149, $99 for the first 3 days.",
        "required": true
      },
      {
        "name": "subject",
        "label": "Email Subject",
        "type": "text",
        "placeholder": "Enter email subject line...",
        "required": false
      },
      {
        "name": "cta",
        "label": "Call to Action",
        "type": "text",
        "placeholder": "Shop Now, Learn More...",
        "required": false
      }
    ],
    "output": "Five emails: teaser, story, launch, doubts answered and last call. Each with send day, subject and full text. Use only real deadlines given.",
    "variations": 1
  },
  {
    "slug": "product-performance-tracker",
    "name": "Product Performance Tracker",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Ranks your products and tells you what to push.",
    "heroVideo": "/media/videos/new_media_0631.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "metrics",
        "name": "Metrics",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "insights",
        "name": "Insights",
        "icon": "\ud83d\udca1"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "Specify Time Range",
        "desc": "Define the date range for your analysis period."
      },
      {
        "title": "List Key Metrics",
        "desc": "Name the KPIs you care about most."
      },
      {
        "title": "Include Benchmarks",
        "desc": "Add industry benchmarks for comparison context."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Products and sales",
        "type": "textarea",
        "placeholder": "e.g. Lamp: 300 views, 12 sales, $45. Rug: 900 views, 4 sales, $120.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Product/Brand Name",
        "type": "text",
        "placeholder": "Your product or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Target Market",
        "type": "text",
        "placeholder": "Who is your ideal customer?",
        "required": false
      }
    ],
    "output": "A table of product, views, sales, conversion and revenue worked out from the input; winners, hidden chances and problems; one action for each.",
    "variations": 1
  },
  {
    "slug": "product-recommendation-engine",
    "name": "Product Recommendation Engine",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Suggests which products to offer together.",
    "heroVideo": "/media/videos/new_media_0632.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "catalog",
        "name": "Catalog",
        "icon": "\ud83d\uded2"
      },
      {
        "id": "pricing",
        "name": "Pricing",
        "icon": "\ud83d\udcb2"
      },
      {
        "id": "promote",
        "name": "Promote",
        "icon": "\ud83d\udce3"
      }
    ],
    "tips": [
      {
        "title": "Name Your Products",
        "desc": "List the products or categories to focus on."
      },
      {
        "title": "Set Revenue Goals",
        "desc": "Include sales targets for strategy alignment."
      },
      {
        "title": "Describe Your Store",
        "desc": "Share your niche and customer type."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your products",
        "type": "textarea",
        "placeholder": "List products with prices, and what people often buy together.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Product/Brand Name",
        "type": "text",
        "placeholder": "Your product or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Target Market",
        "type": "text",
        "placeholder": "Who is your ideal customer?",
        "required": false
      }
    ],
    "output": "A table of product, offer with it, why and where to show it; three bundles with price; text for the offer box.",
    "variations": 1
  },
  {
    "slug": "quality-score-audit",
    "name": "Quality Score Audit",
    "badge": "Audit",
    "badgeColor": "#38a169",
    "description": "Turns Quality Score data into a fix list.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "analysis",
        "name": "Analysis",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "scoring",
        "name": "Scoring",
        "icon": "\u2b50"
      },
      {
        "id": "recommendations",
        "name": "Fixes",
        "icon": "\ud83d\udd27"
      }
    ],
    "tips": [
      {
        "title": "Focus on High-Spend Keywords",
        "desc": "Improving QS on your biggest spenders saves the most money."
      },
      {
        "title": "Fix Below Average First",
        "desc": "Moving from 'Below Average' to 'Average' has the biggest impact."
      },
      {
        "title": "Track QS Weekly",
        "desc": "Quality Score changes are gradual\u2014monitor trends over time."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Quality Score Data",
        "type": "textarea",
        "placeholder": "e.g. running shoes: QS 4, CTR below average, relevance average, page below average.",
        "required": true
      },
      {
        "name": "avgQs",
        "label": "Account Average QS",
        "type": "number",
        "placeholder": "5",
        "required": false
      },
      {
        "name": "priority",
        "label": "Improve First",
        "type": "select",
        "options": [
          "Expected CTR",
          "Ad Relevance",
          "Landing Page Experience",
          "Lowest QS Keywords",
          "Highest Spend Keywords"
        ],
        "required": false
      }
    ],
    "output": "A table of keyword, weakest part and fix, sorted by effect; new ad group or headline where relevance is weak; what to change on the page; order of work.",
    "variations": 1
  },
  {
    "slug": "quality-score-checker",
    "name": "Quality Score Checker",
    "badge": "Audit",
    "badgeColor": "#38a169",
    "description": "Explains what may hold a keyword's Quality Score back.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "analysis",
        "name": "Analysis",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "scoring",
        "name": "Scoring",
        "icon": "\u2b50"
      },
      {
        "id": "recommendations",
        "name": "Fixes",
        "icon": "\ud83d\udd27"
      }
    ],
    "tips": [
      {
        "title": "Check All Three Components",
        "desc": "QS is made of CTR, relevance, and landing page\u2014fix the weakest."
      },
      {
        "title": "QS 7+ Is Good",
        "desc": "Above 7 means you're getting CPC discounts. Below 5 means surcharges."
      },
      {
        "title": "Relevance = Keyword in Ad",
        "desc": "The easiest fix: include the keyword in your headline."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Keywords to Check",
        "type": "textarea",
        "placeholder": "e.g. cheap flights rome. Ad: \"Book travel now\". Page: our homepage.",
        "required": true
      },
      {
        "name": "adCopy",
        "label": "Current Ad Copy",
        "type": "text",
        "placeholder": "Paste your current headline for relevance check",
        "required": false
      },
      {
        "name": "landingUrl",
        "label": "Landing Page URL",
        "type": "text",
        "placeholder": "https://yoursite.com/page",
        "required": false
      }
    ],
    "output": "For each keyword: likely weak part, reason from the ad and page given, and fix; a better headline up to 30 characters. Say that the real score is in Google Ads.",
    "variations": 1
  },
  {
    "slug": "real-time-meta-optimizer",
    "name": "Real Time Meta Optimizer",
    "badge": "Facebook/Meta",
    "badgeColor": "#1877F2",
    "description": "Tells you what to change in a Meta campaign right now.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "targeting",
        "name": "Targeting",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "creative",
        "name": "Creative",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Set performance thresholds",
        "desc": "Define clear ROAS floors and CPA ceilings so the optimizer knows exactly when to intervene."
      },
      {
        "title": "Enable auto-scaling",
        "desc": "Allow the optimizer to increase budgets on winning campaigns during peak conversion windows."
      },
      {
        "title": "Review optimization logs",
        "desc": "Check what changes were made automatically each day to build trust and refine parameters."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Today's numbers",
        "type": "textarea",
        "placeholder": "e.g. Spend $120, 2 sales, CTR 0.7%, frequency 3.8. Target CPA $30.",
        "required": true
      },
      {
        "name": "optimizationSpeed",
        "label": "Optimization Speed",
        "type": "select",
        "options": [
          "Conservative (Hourly)",
          "Standard (15-min intervals)",
          "Aggressive (Real-time)"
        ]
      },
      {
        "name": "targetMetric",
        "label": "Target Metric",
        "type": "select",
        "options": [
          "ROAS",
          "CPA",
          "CTR",
          "CPM",
          "Conversion Rate"
        ]
      }
    ],
    "output": "Act now or wait, with the reason; up to three changes with exact setting and amount; the limit at which to pause; when to look again. Say that you make the changes yourself.",
    "variations": 1
  },
  {
    "slug": "reporting-tools",
    "name": "Reporting Tools",
    "badge": "Analytics",
    "badgeColor": "#805ad5",
    "description": "Builds a report from the numbers you paste.",
    "heroVideo": "/media/videos/new_media_0636.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "metrics",
        "name": "Metrics",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "insights",
        "name": "Insights",
        "icon": "\ud83d\udca1"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "Specify Time Range",
        "desc": "Define the date range for your analysis period."
      },
      {
        "title": "List Key Metrics",
        "desc": "Name the KPIs you care about most."
      },
      {
        "title": "Include Benchmarks",
        "desc": "Add industry benchmarks for comparison context."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Numbers, period and reader",
        "type": "textarea",
        "placeholder": "e.g. For my boss: May spend $900, 30 leads. April $850, 24 leads.",
        "required": true
      }
    ],
    "output": "Headline result; a table with change; three insights; next steps; one question the reader may ask, with an answer.",
    "variations": 1
  },
  {
    "slug": "roas-prediction-platform",
    "name": "ROAS Prediction Platform",
    "badge": "ROI & Attribution",
    "badgeColor": "#805ad5",
    "description": "Estimates ROAS with the maths shown.",
    "heroVideo": "/media/videos/new_media_0637.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "allocation",
        "name": "Allocation",
        "icon": "\ud83d\udcb0"
      },
      {
        "id": "forecast",
        "name": "Forecast",
        "icon": "\ud83d\udd2e"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\udcb5"
      }
    ],
    "tips": [
      {
        "title": "Specify Time Range",
        "desc": "Define the date range for your analysis period."
      },
      {
        "title": "List Key Metrics",
        "desc": "Name the KPIs you care about most."
      },
      {
        "title": "Include Benchmarks",
        "desc": "Add industry benchmarks for comparison context."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Spend, CPC, conversion rate and order value",
        "type": "textarea",
        "placeholder": "e.g. $3,000, CPC $1.20, 2.5% conversion, $70 average order.",
        "required": true
      }
    ],
    "output": "Low, expected and high case in a table with clicks, orders, revenue and ROAS; formulas; break-even ROAS if margin is given; what moves it most. Label as an estimate.",
    "variations": 1
  },
  {
    "slug": "roi-calculator",
    "name": "ROI Calculator",
    "badge": "ROI & Attribution",
    "badgeColor": "#805ad5",
    "description": "Works out the return on your marketing.",
    "heroVideo": "/media/videos/new_media_0638.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "allocation",
        "name": "Allocation",
        "icon": "\ud83d\udcb0"
      },
      {
        "id": "forecast",
        "name": "Forecast",
        "icon": "\ud83d\udd2e"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\udcb5"
      }
    ],
    "tips": [
      {
        "title": "Specify Time Range",
        "desc": "Define the date range for your analysis period."
      },
      {
        "title": "List Key Metrics",
        "desc": "Name the KPIs you care about most."
      },
      {
        "title": "Include Benchmarks",
        "desc": "Add industry benchmarks for comparison context."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Costs and income",
        "type": "textarea",
        "placeholder": "e.g. Ads $1,500, agency $500, sales from it $6,800, margin 40%.",
        "required": true
      }
    ],
    "output": "ROI, profit and break-even with each formula; the same with and without extra costs; what it means in one line; what would double it.",
    "variations": 1
  },
  {
    "slug": "roi-intelligence-platform",
    "name": "ROI Intelligence Platform",
    "badge": "ROI & Attribution",
    "badgeColor": "#805ad5",
    "description": "Shows which activity pays and which does not.",
    "heroVideo": "/media/videos/new_media_0639.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "allocation",
        "name": "Allocation",
        "icon": "\ud83d\udcb0"
      },
      {
        "id": "forecast",
        "name": "Forecast",
        "icon": "\ud83d\udd2e"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\udcb5"
      }
    ],
    "tips": [
      {
        "title": "Specify Time Range",
        "desc": "Define the date range for your analysis period."
      },
      {
        "title": "List Key Metrics",
        "desc": "Name the KPIs you care about most."
      },
      {
        "title": "Include Benchmarks",
        "desc": "Add industry benchmarks for comparison context."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Costs and results by activity",
        "type": "textarea",
        "placeholder": "e.g. SEO $600: 8 clients. Flyers $400: 1 client. A client is worth $300.",
        "required": true
      }
    ],
    "output": "A table of activity, cost, income, profit and ROI, ranked; what to grow, fix and stop; what the numbers leave out.",
    "variations": 1
  },
  {
    "slug": "rule-based-campaign-manager",
    "name": "Rule Based Campaign Manager",
    "badge": "Campaign",
    "badgeColor": "#dd6b20",
    "description": "Turns your plain words into IF/THEN rules.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "setup",
        "name": "Setup",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "monitor",
        "name": "Monitor",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Start with Alerts Only",
        "desc": "Test rules as alerts before enabling auto-actions."
      },
      {
        "title": "Use Lookback Windows",
        "desc": "Base rules on 7-14 day averages, not single-day data."
      },
      {
        "title": "Set Maximum Limits",
        "desc": "Always cap bid increases and budget changes for safety."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Rules to Create",
        "type": "textarea",
        "placeholder": "e.g. If a keyword costs over $50 without a sale, pause it.",
        "required": true
      },
      {
        "name": "ruleType",
        "label": "Rule Category",
        "type": "select",
        "options": [
          "Bid Rules",
          "Budget Rules",
          "Pause/Enable Rules",
          "Alert Rules",
          "Combined"
        ],
        "required": true
      },
      {
        "name": "frequency",
        "label": "Rule Frequency",
        "type": "select",
        "options": [
          "Hourly",
          "Daily",
          "Weekly",
          "Monthly"
        ],
        "required": false
      }
    ],
    "output": "A table of rule name, IF, THEN, period, how often and safety limit; rules that clash; where to enter them in the ad platform.",
    "variations": 1
  },
  {
    "slug": "sales-page-copy-writer",
    "name": "Sales Page Copy Writer",
    "badge": "Marketing",
    "badgeColor": "#ed64a6",
    "description": "Writes a full sales page.",
    "heroVideo": "/media/videos/new_media_0641.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Define Your Topic",
        "desc": "Be specific about the subject for focused content."
      },
      {
        "title": "Set Target Length",
        "desc": "Specify word count for appropriate depth."
      },
      {
        "title": "Know Your Reader",
        "desc": "Describe your audience for the right tone and level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Offer, buyer and proof you have",
        "type": "textarea",
        "placeholder": "e.g. $199 photography course for beginners, 6 videos, feedback on 10 photos.",
        "required": true
      }
    ],
    "output": "Headline and subheadline; problem; offer; what is included; who it is for and not for; [add customer quote]; price; questions and answers; call to action. No invented proof.",
    "variations": 1
  },
  {
    "slug": "schema-generator",
    "name": "Schema Generator",
    "badge": "Schema",
    "badgeColor": "#4299e1",
    "description": "Writes structured data code for your page.",
    "heroVideo": "/media/videos/new_media_0642.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Include Target URL",
        "desc": "Provide the page URL for specific analysis."
      },
      {
        "title": "Add Keywords",
        "desc": "List your primary and secondary target keywords."
      },
      {
        "title": "Mention Competitors",
        "desc": "Name competitors for comparison insights."
      }
    ],
    "formFields": [
      {
        "name": "schemaType",
        "label": "Schema Type",
        "type": "select",
        "options": [
          "Article",
          "Product",
          "LocalBusiness",
          "FAQ",
          "HowTo",
          "Event",
          "Recipe",
          "Review"
        ],
        "required": true
      },
      {
        "name": "pageUrl",
        "label": "Page URL",
        "type": "text",
        "placeholder": "https://example.com/page",
        "required": true
      },
      {
        "name": "details",
        "label": "Details",
        "type": "textarea",
        "placeholder": "Provide details for schema generation",
        "required": true
      }
    ],
    "output": "One valid JSON-LD script in a code block for the type chosen, using only the details given; required fields that are missing; where to paste it and how to test it. Never add ratings or reviews that were not given.",
    "variations": 1
  },
  {
    "slug": "search-term-audit",
    "name": "Search Term Audit",
    "badge": "Audit",
    "badgeColor": "#38a169",
    "description": "Sorts your search terms into keep, block and add.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "analysis",
        "name": "Analysis",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "scoring",
        "name": "Scoring",
        "icon": "\u2b50"
      },
      {
        "id": "recommendations",
        "name": "Fixes",
        "icon": "\ud83d\udd27"
      }
    ],
    "tips": [
      {
        "title": "Sort by Cost",
        "desc": "Start with the highest-cost search terms to find biggest waste."
      },
      {
        "title": "Check Zero-Conversion Terms",
        "desc": "Terms with 10+ clicks and zero conversions are likely waste."
      },
      {
        "title": "Group by Theme",
        "desc": "Cluster related terms to spot patterns and build negative lists."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Search Terms Data",
        "type": "textarea",
        "placeholder": "Paste search term, cost, clicks and conversions.",
        "required": true
      },
      {
        "name": "goal",
        "label": "Audit Goal",
        "type": "select",
        "options": [
          "Find Wasted Spend",
          "Discover New Keywords",
          "Build Negative Lists",
          "Match Type Analysis",
          "Full Audit"
        ],
        "required": true
      },
      {
        "name": "period",
        "label": "Data Period",
        "type": "select",
        "options": [
          "Last 30 Days",
          "Last 90 Days",
          "Last 6 Months"
        ],
        "required": false
      }
    ],
    "output": "Three tables: add as keyword, block as negative with match type, and watch; money spent without a conversion, added up; one pattern you notice.",
    "variations": 1
  },
  {
    "slug": "seasonal-ecommerce-planner",
    "name": "Seasonal Ecommerce Planner",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Plans your shop's year around selling dates.",
    "heroVideo": "/media/videos/new_media_0644.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "catalog",
        "name": "Catalog",
        "icon": "\ud83d\uded2"
      },
      {
        "id": "pricing",
        "name": "Pricing",
        "icon": "\ud83d\udcb2"
      },
      {
        "id": "promote",
        "name": "Promote",
        "icon": "\ud83d\udce3"
      }
    ],
    "tips": [
      {
        "title": "Name Your Products",
        "desc": "List the products or categories to focus on."
      },
      {
        "title": "Set Revenue Goals",
        "desc": "Include sales targets for strategy alignment."
      },
      {
        "title": "Describe Your Store",
        "desc": "Share your niche and customer type."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Shop, country and products",
        "type": "textarea",
        "placeholder": "e.g. Toy shop in Canada, best months November and December.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Product/Brand Name",
        "type": "text",
        "placeholder": "Your product or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Target Market",
        "type": "text",
        "placeholder": "Who is your ideal customer?",
        "required": false
      }
    ],
    "output": "A table of date, event, products, offer idea and when to start; the next event in detail with email, post and ad text; stock reminder.",
    "variations": 1
  },
  {
    "slug": "sentence-expander",
    "name": "Sentence Expander",
    "badge": "Text Editing",
    "badgeColor": "#38b2ac",
    "description": "Makes a short sentence say more.",
    "heroVideo": "/media/videos/new_media_0645.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "transform",
        "name": "Transform",
        "icon": "\ud83d\udd04"
      },
      {
        "id": "style",
        "name": "Style",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "Paste Original Text",
        "desc": "Include the exact text you want transformed."
      },
      {
        "title": "Set Target Tone",
        "desc": "Choose formal, casual, or technical style."
      },
      {
        "title": "Specify Audience",
        "desc": "Mention who will read it for appropriate level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your sentence",
        "type": "textarea",
        "placeholder": "e.g. Our bread is fresh.",
        "required": true
      }
    ],
    "output": "The expanded sentence only, with no invented facts.",
    "variations": 3
  },
  {
    "slug": "sentence-rewriter",
    "name": "Sentence Rewriter",
    "badge": "Text Editing",
    "badgeColor": "#38b2ac",
    "description": "Rewrites a sentence in a new way.",
    "heroVideo": "/media/videos/new_media_0646.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Define Your Topic",
        "desc": "Be specific about the subject for focused content."
      },
      {
        "title": "Set Target Length",
        "desc": "Specify word count for appropriate depth."
      },
      {
        "title": "Know Your Reader",
        "desc": "Describe your audience for the right tone and level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your sentence",
        "type": "textarea",
        "placeholder": "Paste the sentence here.",
        "required": true
      }
    ],
    "output": "The rewritten sentence only, with the same meaning and facts.",
    "variations": 3
  },
  {
    "slug": "sentence-shortener",
    "name": "Sentence Shortener",
    "badge": "Text Editing",
    "badgeColor": "#38b2ac",
    "description": "Makes a long sentence short.",
    "heroVideo": "/media/videos/new_media_0647.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "transform",
        "name": "Transform",
        "icon": "\ud83d\udd04"
      },
      {
        "id": "style",
        "name": "Style",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "Paste Original Text",
        "desc": "Include the exact text you want transformed."
      },
      {
        "title": "Set Target Tone",
        "desc": "Choose formal, casual, or technical style."
      },
      {
        "title": "Specify Audience",
        "desc": "Mention who will read it for appropriate level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your sentence",
        "type": "textarea",
        "placeholder": "Paste the sentence here.",
        "required": true
      }
    ],
    "output": "The short sentence only, same meaning.",
    "variations": 3
  },
  {
    "slug": "sentence-simplifier",
    "name": "Sentence Simplifier",
    "badge": "Text Editing",
    "badgeColor": "#38b2ac",
    "description": "Makes a hard sentence easy.",
    "heroVideo": "/media/videos/new_media_0648.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "transform",
        "name": "Transform",
        "icon": "\ud83d\udd04"
      },
      {
        "id": "style",
        "name": "Style",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "Paste Original Text",
        "desc": "Include the exact text you want transformed."
      },
      {
        "title": "Set Target Tone",
        "desc": "Choose formal, casual, or technical style."
      },
      {
        "title": "Specify Audience",
        "desc": "Mention who will read it for appropriate level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your sentence",
        "type": "textarea",
        "placeholder": "Paste the sentence here.",
        "required": true
      }
    ],
    "output": "The simple sentence only, in everyday words.",
    "variations": 3
  },
  {
    "slug": "seo-audit-tool",
    "name": "SEO Audit Tool",
    "badge": "Audit",
    "badgeColor": "#38a169",
    "description": "Reviews SEO from what you paste and gives a checklist for the rest.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "analysis",
        "name": "Analysis",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "scoring",
        "name": "Scoring",
        "icon": "\u2b50"
      },
      {
        "id": "recommendations",
        "name": "Fixes",
        "icon": "\ud83d\udd27"
      }
    ],
    "tips": [
      {
        "title": "Fix Speed First",
        "desc": "Page speed impacts both QS and organic rankings."
      },
      {
        "title": "Test Mobile",
        "desc": "Google uses mobile-first indexing\u2014mobile experience is critical."
      },
      {
        "title": "Check Core Web Vitals",
        "desc": "LCP, FID, and CLS directly affect user experience scores."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Page address, text and known problems",
        "type": "textarea",
        "placeholder": "Paste title, headings, text, and any PageSpeed or Search Console results.",
        "required": true
      },
      {
        "name": "url",
        "label": "Primary URL",
        "type": "text",
        "placeholder": "https://yoursite.com",
        "required": true
      },
      {
        "name": "focus",
        "label": "Audit Focus",
        "type": "select",
        "options": [
          "Page Speed",
          "Mobile Usability",
          "Core Web Vitals",
          "Technical SEO",
          "Full Audit"
        ],
        "required": false
      }
    ],
    "output": "A table of item, finding, fix and priority from the input; a checklist for what must be tested, with the free tool for each; first three steps. Say that the page was not opened.",
    "variations": 1
  },
  {
    "slug": "seo-title-generator",
    "name": "SEO Title Generator",
    "badge": "SEO",
    "badgeColor": "#4299e1",
    "description": "Writes search titles people click.",
    "heroVideo": "/media/videos/new_media_0650.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "technical",
        "name": "Technical",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "content",
        "name": "Content",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "ranking",
        "name": "Rankings",
        "icon": "\ud83d\udcc8"
      }
    ],
    "tips": [
      {
        "title": "Include Target URL",
        "desc": "Provide the page URL for specific analysis."
      },
      {
        "title": "Add Keywords",
        "desc": "List your primary and secondary target keywords."
      },
      {
        "title": "Mention Competitors",
        "desc": "Name competitors for comparison insights."
      }
    ],
    "formFields": [
      {
        "name": "topic",
        "label": "Topic / Keyword",
        "type": "text",
        "placeholder": "e.g. email marketing tips",
        "required": true
      },
      {
        "name": "count",
        "label": "Number of Titles",
        "type": "select",
        "options": [
          "5",
          "10",
          "20"
        ],
        "required": false
      },
      {
        "name": "style",
        "label": "Style",
        "type": "select",
        "options": [
          "Clickbait",
          "Professional",
          "Question-Based",
          "How-To",
          "Listicle"
        ],
        "required": false
      }
    ],
    "output": "The number of titles asked in a table: title up to 60 characters, character count and why it may work; the one to try first.",
    "variations": 1
  },
  {
    "slug": "serp-analyzer",
    "name": "Serp Analyzer",
    "badge": "SEO",
    "badgeColor": "#4299e1",
    "description": "Suggests what a page needs to rank for your keyword.",
    "heroVideo": "/media/videos/new_media_0651.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "technical",
        "name": "Technical",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "content",
        "name": "Content",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "ranking",
        "name": "Rankings",
        "icon": "\ud83d\udcc8"
      }
    ],
    "tips": [
      {
        "title": "Include Target URL",
        "desc": "Provide the page URL for specific analysis."
      },
      {
        "title": "Add Keywords",
        "desc": "List your primary and secondary target keywords."
      },
      {
        "title": "Mention Competitors",
        "desc": "Name competitors for comparison insights."
      }
    ],
    "formFields": [
      {
        "name": "keyword",
        "label": "Target Keyword",
        "type": "text",
        "placeholder": "e.g. best project management tools",
        "required": true
      },
      {
        "name": "country",
        "label": "Country",
        "type": "select",
        "options": [
          "US",
          "UK",
          "India",
          "Australia",
          "Canada",
          "Global"
        ],
        "required": false
      },
      {
        "name": "depth",
        "label": "Analysis Depth",
        "type": "select",
        "options": [
          "Top 5",
          "Top 10",
          "Top 20"
        ],
        "required": false
      }
    ],
    "output": "Likely intent; page type and headings to cover; questions to answer; title and description; how to check the real results page. Say that live results were not read.",
    "variations": 1
  },
  {
    "slug": "shopify-campaign-manager",
    "name": "Shopify Campaign Manager",
    "badge": "Campaign",
    "badgeColor": "#dd6b20",
    "description": "Plans a campaign for your Shopify store from goal, budget and audience.",
    "heroVideo": "/media/videos/new_media_0652.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "setup",
        "name": "Setup",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "monitor",
        "name": "Monitor",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Define Objective",
        "desc": "Specify campaign goal: awareness, traffic, or conversions."
      },
      {
        "title": "Set Budget Range",
        "desc": "Include your budget for realistic recommendations."
      },
      {
        "title": "Name Your Audience",
        "desc": "Describe your ideal customer profile."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your campaign",
        "type": "textarea",
        "placeholder": "e.g. Sell 50 candle sets before Mother's Day, $600, past buyers and gift shoppers.",
        "required": true
      }
    ],
    "output": "Offer; a table of date, channel, message and budget that adds up; one ad, one email and one post in full; numbers to check.",
    "variations": 1
  },
  {
    "slug": "shopify-marketing-tools",
    "name": "Shopify Marketing Tools",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Suggests how to price and promote your Shopify products.",
    "heroVideo": "/media/videos/new_media_0653.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "catalog",
        "name": "Catalog",
        "icon": "\ud83d\uded2"
      },
      {
        "id": "pricing",
        "name": "Pricing",
        "icon": "\ud83d\udcb2"
      },
      {
        "id": "promote",
        "name": "Promote",
        "icon": "\ud83d\udce3"
      }
    ],
    "tips": [
      {
        "title": "Name Your Products",
        "desc": "List the products or categories to focus on."
      },
      {
        "title": "Set Revenue Goals",
        "desc": "Include sales targets for strategy alignment."
      },
      {
        "title": "Describe Your Store",
        "desc": "Share your niche and customer type."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Products, prices and problem",
        "type": "textarea",
        "placeholder": "e.g. Phone cases at $19, cost $5, few repeat buyers.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Product/Brand Name",
        "type": "text",
        "placeholder": "Your product or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Target Market",
        "type": "text",
        "placeholder": "Who is your ideal customer?",
        "required": false
      }
    ],
    "output": "Price and bundle ideas with margin worked out where cost is given; three promotions; one ready ad and one email; what to try first.",
    "variations": 1
  },
  {
    "slug": "shopping-campaign-intelligence",
    "name": "Shopping Campaign Intelligence",
    "badge": "Campaign",
    "badgeColor": "#dd6b20",
    "description": "Finds ways to win more in Google Shopping.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "setup",
        "name": "Setup",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "monitor",
        "name": "Monitor",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Segment by Performance",
        "desc": "Group products into heroes, zombies, and villains by ROAS."
      },
      {
        "title": "Optimize Product Titles",
        "desc": "Include brand, product type, and key attributes in titles."
      },
      {
        "title": "Use Supplemental Feeds",
        "desc": "Add custom labels and extra attributes for better targeting."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Shopping Campaign Details",
        "type": "textarea",
        "placeholder": "e.g. 80 bags, ROAS 250%, target 400%, rivals $10 cheaper.",
        "required": true
      },
      {
        "name": "productCount",
        "label": "Number of Products",
        "type": "number",
        "placeholder": "500",
        "required": false
      },
      {
        "name": "focus",
        "label": "Intelligence Focus",
        "type": "select",
        "options": [
          "Competitor Pricing",
          "Feed Optimization",
          "Bid Strategy",
          "Product Segmentation",
          "Full Analysis"
        ],
        "required": false
      },
      {
        "name": "targetRoas",
        "label": "Target ROAS (%)",
        "type": "number",
        "placeholder": "400",
        "required": false
      }
    ],
    "output": "A table of product group, problem and action; feed fixes; campaign split by margin or price; negatives; what to check on rivals yourself.",
    "variations": 1
  },
  {
    "slug": "smart-scheduling-engine",
    "name": "Smart Scheduling Engine",
    "badge": "Automation",
    "badgeColor": "#0075ff",
    "description": "Plans when to do your marketing tasks.",
    "heroVideo": "/media/videos/new_media_0655.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "build",
        "name": "Build",
        "icon": "\ud83c\udfd7\ufe0f"
      },
      {
        "id": "triggers",
        "name": "Triggers",
        "icon": "\u26a1"
      },
      {
        "id": "logs",
        "name": "Logs",
        "icon": "\ud83d\udccb"
      }
    ],
    "tips": [
      {
        "title": "Describe the Process",
        "desc": "Explain the workflow you want to automate."
      },
      {
        "title": "Set Triggers",
        "desc": "Define what events should start the automation."
      },
      {
        "title": "Define Actions",
        "desc": "List what should happen when triggered."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Tasks, time and deadlines",
        "type": "textarea",
        "placeholder": "e.g. 6 hours a week: 3 posts, newsletter, ads check, launch on the 20th.",
        "required": true
      }
    ],
    "output": "A weekly timetable with tasks and minutes that fits the time given; what to batch; what to move if the week goes wrong.",
    "variations": 1
  },
  {
    "slug": "social-analytics-dashboard",
    "name": "Social Analytics Dashboard",
    "badge": "Social Media",
    "badgeColor": "#e53e8c",
    "description": "Compares your social channels from the numbers you paste.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "create",
        "name": "Create",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "schedule",
        "name": "Schedule",
        "icon": "\ud83d\udcc5"
      },
      {
        "id": "analytics",
        "name": "Analytics",
        "icon": "\ud83d\udcc8"
      }
    ],
    "tips": [
      {
        "title": "Focus on growth metrics",
        "desc": "Track follower growth rate (%), engagement rate, and reach per post \u2014 not just total follower count."
      },
      {
        "title": "Compare platforms",
        "desc": "Side-by-side platform comparison shows where your content performs best and where to invest more."
      },
      {
        "title": "Export for clients",
        "desc": "Generate branded PDF reports for clients or stakeholders with one click \u2014 no manual spreadsheet work."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Numbers per channel",
        "type": "textarea",
        "placeholder": "e.g. Instagram: 3k followers, 200 likes a post. TikTok: 900, 5k views.",
        "required": true
      },
      {
        "name": "platforms",
        "label": "Platforms to Track",
        "type": "select",
        "options": [
          "Instagram Only",
          "Instagram + Facebook",
          "All Meta Platforms",
          "All Social Platforms"
        ]
      },
      {
        "name": "reportType",
        "label": "Report Type",
        "type": "select",
        "options": [
          "Weekly Summary",
          "Monthly Deep Dive",
          "Quarterly Review",
          "Custom Date Range"
        ]
      }
    ],
    "output": "A table of channel, size, engagement and trend where given; the best channel for your time; what to post more; next month's target.",
    "variations": 1
  },
  {
    "slug": "social-hashtag-generator",
    "name": "Social Hashtag Generator",
    "badge": "Social Media",
    "badgeColor": "#e53e8c",
    "description": "Builds a hashtag plan for your topic.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Research competitors",
        "desc": "Analyze which hashtags your top competitors use and which ones drive their highest engagement posts."
      },
      {
        "title": "Track hashtag performance",
        "desc": "Monitor which of your hashtags actually drive impressions from Explore and hashtag searches."
      },
      {
        "title": "Create hashtag groups",
        "desc": "Build themed hashtag groups (product, lifestyle, industry, location) to rotate across posts."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Content Topic or Niche",
        "type": "textarea",
        "placeholder": "e.g. Home workouts for beginners, Instagram and TikTok.",
        "required": true
      },
      {
        "name": "strategy",
        "label": "Hashtag Strategy",
        "type": "select",
        "options": [
          "Maximum Reach",
          "Niche Targeting",
          "Trending Now",
          "Competitor Analysis",
          "Balanced Mix"
        ]
      },
      {
        "name": "platform",
        "label": "Platform",
        "type": "select",
        "options": [
          "Instagram",
          "TikTok",
          "Twitter/X",
          "YouTube",
          "All Platforms"
        ]
      }
    ],
    "output": "Hashtags in groups by broad, niche and specific; three ready sets to rotate; how to check each one in the app. Say that popularity was not checked.",
    "variations": 1
  },
  {
    "slug": "social-media-post-generator",
    "name": "Social Media Post Generator",
    "badge": "Social Media",
    "badgeColor": "#e53e8c",
    "description": "Writes complete posts for the platform you choose.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Specify your platform",
        "desc": "Each platform has different formats, character limits, and audience expectations \u2014 generate per platform for best results."
      },
      {
        "title": "Include visual direction",
        "desc": "AI also suggests image/video concepts to pair with the text for higher-performing posts."
      },
      {
        "title": "Generate in batches",
        "desc": "Create 10-15 posts at once around a content theme for a week's worth of content in minutes."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Post Topic or Content Brief",
        "type": "textarea",
        "placeholder": "e.g. We now open on Sundays. Friendly cafe, families.",
        "required": true
      },
      {
        "name": "platform",
        "label": "Platform",
        "type": "select",
        "options": [
          "Instagram (Feed)",
          "Instagram (Reel Script)",
          "Instagram (Carousel)",
          "TikTok Script",
          "LinkedIn Post",
          "Twitter Thread",
          "Facebook Post"
        ]
      },
      {
        "name": "postCount",
        "label": "Number of Posts",
        "type": "select",
        "options": [
          "1 post",
          "3 posts",
          "5 posts",
          "10 posts"
        ]
      }
    ],
    "output": "One complete post in the platform's style with hook, body, call to action, hashtags and image or video idea. Each variation has a different hook.",
    "variations": 3,
    "picture": true
  },
  {
    "slug": "study-notes-generator",
    "name": "Study Notes Generator",
    "badge": "Education",
    "badgeColor": "#63b3ed",
    "description": "Turns a topic or text into study notes.",
    "heroVideo": "/media/videos/new_media_0659.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Name the Subject",
        "desc": "Specify the exact topic or course."
      },
      {
        "title": "Set Difficulty",
        "desc": "Indicate beginner, intermediate, or advanced."
      },
      {
        "title": "Define Format",
        "desc": "Choose notes, flashcards, quiz, or summary."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Topic or text, and level",
        "type": "textarea",
        "placeholder": "Paste your text, or e.g. Causes of World War I, high school.",
        "required": true
      }
    ],
    "output": "Short overview; notes under headings; key terms with meaning; memory tip; five quick questions with answers.",
    "variations": 1
  },
  {
    "slug": "technical-explanation-writer",
    "name": "Technical Explanation Writer",
    "badge": "Developer",
    "badgeColor": "#a0aec0",
    "description": "Explains a technical topic for your reader.",
    "heroVideo": "/media/videos/new_media_0660.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Define Your Topic",
        "desc": "Be specific about the subject for focused content."
      },
      {
        "title": "Set Target Length",
        "desc": "Specify word count for appropriate depth."
      },
      {
        "title": "Know Your Reader",
        "desc": "Describe your audience for the right tone and level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Topic and reader",
        "type": "textarea",
        "placeholder": "e.g. What an API is, for a shop owner.",
        "required": true
      }
    ],
    "output": "What it is in one line; how it works in steps; example; limits or risks; short glossary.",
    "variations": 1
  },
  {
    "slug": "testimonial-generator",
    "name": "Testimonial Generator",
    "badge": "Marketing",
    "badgeColor": "#ed64a6",
    "description": "Gets you real testimonials: request messages, and real feedback polished.",
    "heroVideo": "/media/videos/new_media_0661.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Be Detailed",
        "desc": "Provide specific information for accurate Testimonial Generator results."
      },
      {
        "title": "Set Clear Goals",
        "desc": "Define what success looks like for your task."
      },
      {
        "title": "Iterate Results",
        "desc": "Refine your input based on initial output."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Customer feedback or who you will ask",
        "type": "textarea",
        "placeholder": "Paste real feedback to tidy, or e.g. Ask 10 cleaning clients for a review.",
        "required": true
      }
    ],
    "output": "If feedback was pasted: a short and a longer version that keep the customer's meaning, to be approved by the customer. If not: a request message, three easy questions to send and a thank-you reply. Never invent a testimonial.",
    "variations": 1
  },
  {
    "slug": "tiktok-ad-creator",
    "name": "TikTok Ad Creator",
    "badge": "TikTok",
    "badgeColor": "#00f2ea",
    "description": "Writes TikTok ad scripts that look native.",
    "heroVideo": "/media/videos/new_media_0662.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "create",
        "name": "Create",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "schedule",
        "name": "Schedule",
        "icon": "\ud83d\udcc5"
      },
      {
        "id": "analytics",
        "name": "Analytics",
        "icon": "\ud83d\udcc8"
      }
    ],
    "tips": [
      {
        "title": "Name Your Platform",
        "desc": "Specify which social platform for optimized output."
      },
      {
        "title": "Describe Your Brand",
        "desc": "Share your brand voice for consistent messaging."
      },
      {
        "title": "Include Context",
        "desc": "Mention the occasion, trend, or campaign theme."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Product and viewer",
        "type": "textarea",
        "placeholder": "e.g. Lint remover, pet owners, before and after on a black sofa.",
        "required": true
      }
    ],
    "output": "One 15-30 second script in a table of seconds, picture, voice and words on screen; hook in the first two seconds; caption; filming tip.",
    "variations": 3
  },
  {
    "slug": "twitter-thread-generator",
    "name": "Twitter Thread Generator",
    "badge": "Twitter/X",
    "badgeColor": "#1DA1F2",
    "description": "Writes an X thread people read to the end.",
    "heroVideo": "/media/videos/new_media_0663.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Name Your Platform",
        "desc": "Specify which social platform for optimized output."
      },
      {
        "title": "Describe Your Brand",
        "desc": "Share your brand voice for consistent messaging."
      },
      {
        "title": "Include Context",
        "desc": "Mention the occasion, trend, or campaign theme."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Topic and point of view",
        "type": "textarea",
        "placeholder": "e.g. 5 things I learned opening a food truck.",
        "required": true
      }
    ],
    "output": "A thread of 6-9 posts, numbered, each up to 280 characters: hook, one idea per post, close with a question or call to action.",
    "variations": 3
  },
  {
    "slug": "unified-analytics-platform",
    "name": "Unified Analytics Platform",
    "badge": "Analytics",
    "badgeColor": "#805ad5",
    "description": "Puts numbers from several tools into one picture.",
    "heroVideo": "/media/videos/new_media_0664.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "metrics",
        "name": "Metrics",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "insights",
        "name": "Insights",
        "icon": "\ud83d\udca1"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "Specify Time Range",
        "desc": "Define the date range for your analysis period."
      },
      {
        "title": "List Key Metrics",
        "desc": "Name the KPIs you care about most."
      },
      {
        "title": "Include Benchmarks",
        "desc": "Add industry benchmarks for comparison context."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Numbers from each tool",
        "type": "textarea",
        "placeholder": "e.g. GA4: 5,000 visits. Shop: 90 orders, $4,500. Ads: $1,100. Email: 20 orders.",
        "required": true
      }
    ],
    "output": "One table with all sources; shared figures such as conversion and cost per order worked out; where numbers disagree and why that can happen; what to do next.",
    "variations": 1
  },
  {
    "slug": "visual-performance-optimizer",
    "name": "Visual Performance Optimizer",
    "badge": "Creative",
    "badgeColor": "#9f7aea",
    "description": "Improves the look of your ad from your description.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "metrics",
        "name": "Metrics",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "insights",
        "name": "Insights",
        "icon": "\ud83d\udca1"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "Test visual hooks",
        "desc": "The first impression matters \u2014 test different color schemes and hero images to find what stops the scroll."
      },
      {
        "title": "Optimize text overlay",
        "desc": "Meta recommends less than 20% text on images \u2014 this tool ensures compliance while maximizing message impact."
      },
      {
        "title": "Analyze competitors",
        "desc": "Input competitor ad URLs to see which visual patterns are working in your industry."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Ad Creative URL or Description",
        "type": "textarea",
        "placeholder": "e.g. Dark photo of a burger, small white text, logo top left, CTR 0.9%.",
        "required": true
      },
      {
        "name": "optimizationFocus",
        "label": "Optimization Focus",
        "type": "select",
        "options": [
          "Color & Contrast",
          "Text Overlay",
          "Composition & Layout",
          "Human Elements",
          "Full Visual Audit"
        ]
      },
      {
        "name": "benchmark",
        "label": "Benchmark Against",
        "type": "select",
        "options": [
          "Your Best Performers",
          "Industry Average",
          "Top 10% in Category",
          "Competitor Creatives"
        ]
      }
    ],
    "output": "A table of element, problem and change for picture, text, colour, layout and logo; new layout described from top to bottom; two versions to test. Say that the image itself was not seen.",
    "variations": 1
  },
  {
    "slug": "webinar-script-writer",
    "name": "Webinar Script Writer",
    "badge": "Content Writing",
    "badgeColor": "#01b574",
    "description": "Writes a webinar script from welcome to offer.",
    "heroVideo": "/media/videos/new_media_0666.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Define Your Topic",
        "desc": "Be specific about the subject for focused content."
      },
      {
        "title": "Set Target Length",
        "desc": "Specify word count for appropriate depth."
      },
      {
        "title": "Know Your Reader",
        "desc": "Describe your audience for the right tone and level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Topic, audience, length and offer",
        "type": "textarea",
        "placeholder": "e.g. 45 minutes, tax basics for freelancers, offer: $49 checklist pack.",
        "required": true
      },
      {
        "name": "tone",
        "label": "Tone of Voice",
        "type": "select",
        "options": [
          "Professional",
          "Casual",
          "Friendly",
          "Formal",
          "Persuasive"
        ],
        "required": false
      },
      {
        "name": "wordCount",
        "label": "Word Count",
        "type": "number",
        "placeholder": "500",
        "required": false
      }
    ],
    "output": "Title; timed outline; spoken script for opening, each part and close; questions to ask the audience; offer; likely questions with answers.",
    "variations": 1
  },
  {
    "slug": "website-grader",
    "name": "Website Grader",
    "badge": "Grader",
    "badgeColor": "#38a169",
    "description": "Grades your website from what you describe and paste.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "analysis",
        "name": "Analysis",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "scoring",
        "name": "Scoring",
        "icon": "\u2b50"
      },
      {
        "id": "recommendations",
        "name": "Fixes",
        "icon": "\ud83d\udd27"
      }
    ],
    "tips": [
      {
        "title": "Test Key Landing Pages",
        "desc": "Grade each landing page individually, not just the homepage."
      },
      {
        "title": "Compare to Competitors",
        "desc": "Grade competitor sites to benchmark your performance."
      },
      {
        "title": "Fix Critical Issues First",
        "desc": "Focus on red flags before optimizing yellow warnings."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Website address and what you see",
        "type": "textarea",
        "placeholder": "Paste the homepage text, and PageSpeed results if you have them.",
        "required": true
      },
      {
        "name": "url",
        "label": "Website URL",
        "type": "text",
        "placeholder": "https://yoursite.com",
        "required": true
      },
      {
        "name": "focus",
        "label": "Grade Focus",
        "type": "select",
        "options": [
          "Overall Performance",
          "Speed & Performance",
          "SEO Health",
          "Mobile Experience",
          "Security & SSL",
          "Conversion Readiness"
        ],
        "required": false
      }
    ],
    "output": "A table of area, finding from the input, grade A-F or \"not tested\", and fix; free tools for the untested parts; three fixes in order. Say that the site was not opened.",
    "variations": 1
  },
  {
    "slug": "whitepaper-generator",
    "name": "Whitepaper Generator",
    "badge": "Content Writing",
    "badgeColor": "#01b574",
    "description": "Writes a whitepaper draft from your expertise.",
    "heroVideo": "/media/videos/new_media_0668.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Define Your Topic",
        "desc": "Be specific about the subject for focused content."
      },
      {
        "title": "Set Target Length",
        "desc": "Specify word count for appropriate depth."
      },
      {
        "title": "Know Your Reader",
        "desc": "Describe your audience for the right tone and level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Topic, reader and your facts",
        "type": "textarea",
        "placeholder": "e.g. Reducing food waste in hotels, for managers. Paste your data.",
        "required": true
      },
      {
        "name": "tone",
        "label": "Tone of Voice",
        "type": "select",
        "options": [
          "Professional",
          "Casual",
          "Friendly",
          "Formal",
          "Persuasive"
        ],
        "required": false
      },
      {
        "name": "wordCount",
        "label": "Word Count",
        "type": "number",
        "placeholder": "500",
        "required": false
      }
    ],
    "output": "Title; summary; problem; approach; evidence using only the facts given with [add source] marks; steps; conclusion; about the author.",
    "variations": 1
  },
  {
    "slug": "workflow-automation-builder",
    "name": "Workflow Automation Builder",
    "badge": "Automation",
    "badgeColor": "#0075ff",
    "description": "Designs a marketing workflow you can set up.",
    "heroVideo": "/media/videos/new_media_0669.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "build",
        "name": "Build",
        "icon": "\ud83c\udfd7\ufe0f"
      },
      {
        "id": "triggers",
        "name": "Triggers",
        "icon": "\u26a1"
      },
      {
        "id": "logs",
        "name": "Logs",
        "icon": "\ud83d\udccb"
      }
    ],
    "tips": [
      {
        "title": "Describe the Process",
        "desc": "Explain the workflow you want to automate."
      },
      {
        "title": "Set Triggers",
        "desc": "Define what events should start the automation."
      },
      {
        "title": "Define Actions",
        "desc": "List what should happen when triggered."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "What should happen and your tools",
        "type": "textarea",
        "placeholder": "e.g. New lead from a form: email, wait 2 days, text, then tell me.",
        "required": true
      }
    ],
    "output": "Workflow as numbered steps with trigger, wait, condition and action; the text of each message; fields needed; test plan.",
    "variations": 1
  },
  {
    "slug": "youtube-ad-script-writer",
    "name": "YouTube Ad Script Writer",
    "badge": "YouTube",
    "badgeColor": "#FF0000",
    "description": "Writes YouTube ads that hold viewers past the skip button.",
    "heroVideo": "/media/videos/new_media_0670.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Define Your Topic",
        "desc": "Be specific about the subject for focused content."
      },
      {
        "title": "Set Target Length",
        "desc": "Specify word count for appropriate depth."
      },
      {
        "title": "Know Your Reader",
        "desc": "Describe your audience for the right tone and level."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Describe what you need",
        "type": "textarea",
        "placeholder": "e.g. Meal kit for students, $4 a meal, funny.",
        "required": true
      },
      {
        "name": "videoTopic",
        "label": "Video Topic",
        "type": "text",
        "placeholder": "What is your video about?",
        "required": false
      },
      {
        "name": "duration",
        "label": "Video Duration",
        "type": "select",
        "options": [
          "Short (<1 min)",
          "Medium (1-5 min)",
          "Long (5-15 min)",
          "Extended (15+ min)"
        ],
        "required": false
      }
    ],
    "output": "One script for the length chosen in a table of seconds, picture and voice; hook in the first five seconds; call to action; end screen text.",
    "variations": 3
  },
  {
    "slug": "youtube-description-generator",
    "name": "YouTube Description Generator",
    "badge": "YouTube",
    "badgeColor": "#FF0000",
    "description": "Writes a YouTube description that helps viewers and search.",
    "heroVideo": "/media/videos/new_media_0671.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Describe Video Content",
        "desc": "Summarize what the video covers for relevant titles."
      },
      {
        "title": "Include Keywords",
        "desc": "Add search terms viewers would use to find your video."
      },
      {
        "title": "State Your Channel Niche",
        "desc": "Mention your channel topic for consistent branding."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Describe what you need",
        "type": "textarea",
        "placeholder": "e.g. How to repot an orchid, 8 minutes, link to our soil.",
        "required": true
      },
      {
        "name": "videoTopic",
        "label": "Video Topic",
        "type": "text",
        "placeholder": "What is your video about?",
        "required": false
      },
      {
        "name": "duration",
        "label": "Video Duration",
        "type": "select",
        "options": [
          "Short (<1 min)",
          "Medium (1-5 min)",
          "Long (5-15 min)",
          "Extended (15+ min)"
        ],
        "required": false
      }
    ],
    "output": "First two lines that work alone; summary; [00:00] chapter list to complete; links section; call to action; up to three hashtags.",
    "variations": 1
  },
  {
    "slug": "youtube-title-generator",
    "name": "YouTube Title Generator",
    "badge": "YouTube",
    "badgeColor": "#FF0000",
    "description": "Writes YouTube titles worth clicking.",
    "heroVideo": "/media/videos/new_media_0672.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "writing",
        "name": "Writing",
        "icon": "\u270d\ufe0f"
      },
      {
        "id": "editing",
        "name": "Editing",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "publish",
        "name": "Publish",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Describe Video Content",
        "desc": "Summarize what the video covers for relevant titles."
      },
      {
        "title": "Include Keywords",
        "desc": "Add search terms viewers would use to find your video."
      },
      {
        "title": "State Your Channel Niche",
        "desc": "Mention your channel topic for consistent branding."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Describe what you need",
        "type": "textarea",
        "placeholder": "e.g. I lived on $5 a day for a week.",
        "required": true
      },
      {
        "name": "videoTopic",
        "label": "Video Topic",
        "type": "text",
        "placeholder": "What is your video about?",
        "required": false
      },
      {
        "name": "duration",
        "label": "Video Duration",
        "type": "select",
        "options": [
          "Short (<1 min)",
          "Medium (1-5 min)",
          "Long (5-15 min)",
          "Extended (15+ min)"
        ],
        "required": false
      }
    ],
    "output": "Ten titles up to 60 characters in a table with character count and style; the best two with a matching thumbnail text of up to four words.",
    "variations": 1
  },
  {
    "slug": "ad-testing",
    "name": "Ad Testing & Optimization",
    "badge": "Google Ads",
    "badgeColor": "#4285F4",
    "description": "Writes ad variants and a fair test for them.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "variants",
        "name": "Variants",
        "icon": "\ud83d\udd00"
      },
      {
        "id": "results",
        "name": "Results",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "apply",
        "name": "Apply",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Test One Element",
        "desc": "Change only one variable at a time for clear, actionable results."
      },
      {
        "title": "Minimum 1000 Impressions",
        "desc": "Wait for statistical significance before declaring a winner."
      },
      {
        "title": "Use Multi-Ad Groups",
        "desc": "Run 3+ ad variants per ad group for faster learning."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Current Ad Copy",
        "type": "textarea",
        "placeholder": "Paste your headlines and descriptions, with CTR if you have it.",
        "required": true
      },
      {
        "name": "goal",
        "label": "Test Goal",
        "type": "select",
        "options": [
          "Higher CTR",
          "More Conversions",
          "Lower CPA",
          "Better Quality Score"
        ],
        "required": true
      },
      {
        "name": "variants",
        "label": "Number of Variants",
        "type": "select",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "required": false
      },
      {
        "name": "audience",
        "label": "Target Audience",
        "type": "text",
        "placeholder": "e.g. B2B SaaS, ecommerce shoppers, local services",
        "required": false
      }
    ],
    "output": "Hypothesis; the number of variants asked, each with headlines up to 30 and descriptions up to 90 characters and the idea it tests; how long to run; how to choose the winner.",
    "variations": 1
  },
  {
    "slug": "auditing",
    "name": "PPC Account Auditor",
    "badge": "Audit",
    "badgeColor": "#FBBC05",
    "description": "Audits your Google Ads account from what you describe.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udccb"
      },
      {
        "id": "issues",
        "name": "Issues",
        "icon": "\u26a0\ufe0f"
      },
      {
        "id": "opportunities",
        "name": "Opportunities",
        "icon": "\ud83d\udca1"
      },
      {
        "id": "report",
        "name": "Report",
        "icon": "\ud83d\udcc4"
      }
    ],
    "tips": [
      {
        "title": "Include Account ID",
        "desc": "Provide your Google Ads account ID for a more specific audit."
      },
      {
        "title": "Set Time Range",
        "desc": "Audit at least 90 days of data for meaningful insights."
      },
      {
        "title": "List Priorities",
        "desc": "Mention if you care more about leads, sales, or brand awareness."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Account Details",
        "type": "textarea",
        "placeholder": "e.g. $4,000 a month, 6 campaigns, leads for a law firm, no negatives for a year.",
        "required": true
      },
      {
        "name": "accountId",
        "label": "Main Goal",
        "type": "text",
        "placeholder": "e.g. more calls, lower cost per lead",
        "required": false
      },
      {
        "name": "spend",
        "label": "Monthly Ad Spend",
        "type": "select",
        "options": [
          "Under $1,000",
          "$1,000-$5,000",
          "$5,000-$25,000",
          "$25,000-$100,000",
          "$100,000+"
        ],
        "required": false
      },
      {
        "name": "focus",
        "label": "Audit Focus",
        "type": "select",
        "options": [
          "Full Account",
          "Campaign Structure",
          "Keywords",
          "Ad Copy",
          "Bidding",
          "Landing Pages"
        ],
        "required": false
      }
    ],
    "output": "A table of area, finding, risk and fix; five fixes in order with effort; what data to export for a deeper check.",
    "variations": 1
  },
  {
    "slug": "automation",
    "name": "Google Ads Automation Rules",
    "badge": "Google Ads",
    "badgeColor": "#4285F4",
    "description": "Turns a goal into safe Google Ads rules.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "rules",
        "name": "Rules",
        "icon": "\ud83d\udcd0"
      },
      {
        "id": "schedule",
        "name": "Schedule",
        "icon": "\ud83d\udd50"
      },
      {
        "id": "logs",
        "name": "Logs",
        "icon": "\ud83d\udccb"
      }
    ],
    "tips": [
      {
        "title": "Start Conservative",
        "desc": "Begin with notification-only rules before enabling auto-actions."
      },
      {
        "title": "Set Safety Limits",
        "desc": "Always set maximum bid and budget caps to prevent overspend."
      },
      {
        "title": "Use Lookback Windows",
        "desc": "Base rules on 7-14 day averages, not single-day spikes."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "What do you want to automate?",
        "type": "textarea",
        "placeholder": "e.g. Pause keywords with CPA over $50 and fewer than 2 conversions in 30 days.",
        "required": true
      },
      {
        "name": "action",
        "label": "Automation Type",
        "type": "select",
        "options": [
          "Bid Adjustments",
          "Pause/Enable",
          "Budget Reallocation",
          "Alert Only",
          "Ad Scheduling"
        ],
        "required": true
      },
      {
        "name": "frequency",
        "label": "Check Frequency",
        "type": "select",
        "options": [
          "Every Hour",
          "Every 6 Hours",
          "Daily",
          "Weekly"
        ],
        "required": false
      },
      {
        "name": "conditions",
        "label": "Performance Conditions",
        "type": "text",
        "placeholder": "e.g. CPA > $30, CTR < 1%, Impressions > 1000",
        "required": false
      }
    ],
    "output": "A table of rule, condition, action, period and limit; steps to create it in Google Ads; what could go wrong; how to test on a small part first.",
    "variations": 1
  },
  {
    "slug": "budget-management",
    "name": "Budget Management Tool",
    "badge": "Budget",
    "badgeColor": "#34A853",
    "description": "Keeps your monthly ad spend on plan.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcb0"
      },
      {
        "id": "allocation",
        "name": "Allocation",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "forecast",
        "name": "Forecast",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "alerts",
        "name": "Alerts",
        "icon": "\ud83d\udd14"
      }
    ],
    "tips": [
      {
        "title": "Set Monthly Cap",
        "desc": "Define your total monthly budget to prevent overspend."
      },
      {
        "title": "Rank Campaigns",
        "desc": "Prioritize campaigns by ROI so budget flows to winners first."
      },
      {
        "title": "Plan for Seasonality",
        "desc": "Mention peak periods so forecasts account for demand spikes."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Budget Overview",
        "type": "textarea",
        "placeholder": "e.g. $6,000 a month, day 10, spent $2,600, three campaigns.",
        "required": true
      },
      {
        "name": "totalBudget",
        "label": "Total Monthly Budget ($)",
        "type": "number",
        "placeholder": "5000",
        "required": true
      },
      {
        "name": "campaigns",
        "label": "Number of Active Campaigns",
        "type": "number",
        "placeholder": "10",
        "required": false
      },
      {
        "name": "goal",
        "label": "Primary Goal",
        "type": "select",
        "options": [
          "Maximize Conversions",
          "Minimize CPA",
          "Maximize ROAS",
          "Even Distribution",
          "Brand + Performance Split"
        ],
        "required": false
      }
    ],
    "output": "Pacing with the sum shown; what you will spend at this pace; new daily budgets by campaign; alert limits; month-end routine.",
    "variations": 1
  },
  {
    "slug": "data-studio-reporting",
    "name": "Looker Studio Report Builder",
    "badge": "Analytics",
    "badgeColor": "#4285F4",
    "description": "Designs a Looker Studio report you can build.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "metrics",
        "name": "Metrics",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "layout",
        "name": "Layout",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "Pick Key KPIs",
        "desc": "Choose 5-8 core metrics that matter most to stakeholders."
      },
      {
        "title": "Add Date Ranges",
        "desc": "Include comparison periods (this month vs last month) for context."
      },
      {
        "title": "Segment by Campaign",
        "desc": "Break down data by campaign type for actionable insights."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Report Requirements",
        "type": "textarea",
        "placeholder": "e.g. Monthly report for a hotel client: bookings, cost, best campaigns.",
        "required": true
      },
      {
        "name": "reportType",
        "label": "Report Type",
        "type": "select",
        "options": [
          "Monthly Performance",
          "Weekly Dashboard",
          "Campaign Deep-Dive",
          "Executive Summary",
          "ROI Report"
        ],
        "required": true
      },
      {
        "name": "metrics",
        "label": "Key Metrics",
        "type": "text",
        "placeholder": "e.g. CTR, CPA, ROAS, Conversions, Impression Share",
        "required": false
      },
      {
        "name": "platform",
        "label": "Data Source",
        "type": "select",
        "options": [
          "Google Ads Only",
          "Google Ads + Analytics",
          "Multi-Platform",
          "Google Ads + Search Console"
        ],
        "required": false
      }
    ],
    "output": "Page layout from top to bottom; a table of chart, metric, dimension and source; calculated fields with formulas; build steps; summary text template.",
    "variations": 1
  },
  {
    "slug": "free-ppc-tools",
    "name": "Free PPC Audit Report",
    "badge": "Audit",
    "badgeColor": "#FBBC05",
    "description": "Gives a quick PPC check from your description.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83c\udd93"
      },
      {
        "id": "scan",
        "name": "Scan",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "results",
        "name": "Results",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "fix",
        "name": "Fix",
        "icon": "\ud83d\udd27"
      }
    ],
    "tips": [
      {
        "title": "Share Campaign Names",
        "desc": "List your top 3-5 campaigns for a focused audit."
      },
      {
        "title": "Include Spend Data",
        "desc": "Mention approximate monthly spend for realistic recommendations."
      },
      {
        "title": "Note Pain Points",
        "desc": "Tell us what's not working so we can prioritize."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Account Description",
        "type": "textarea",
        "placeholder": "e.g. Dentist, $1,200 a month, 2 campaigns, many calls for jobs.",
        "required": true
      },
      {
        "name": "industry",
        "label": "Industry",
        "type": "text",
        "placeholder": "e.g. SaaS, ecommerce, real estate, healthcare",
        "required": true
      },
      {
        "name": "platform",
        "label": "Platform",
        "type": "select",
        "options": [
          "Google Ads",
          "Microsoft Ads",
          "Both"
        ],
        "required": false
      },
      {
        "name": "issues",
        "label": "Known Issues",
        "type": "text",
        "placeholder": "e.g. high CPA, low CTR, wasted spend on irrelevant clicks",
        "required": false
      }
    ],
    "output": "Likely leaks in a table with sign, cause and fix; negatives to add; three things to check in the account today.",
    "variations": 1
  },
  {
    "slug": "free-tool-comparisons",
    "name": "PPC Tool Comparison Engine",
    "badge": "Google Ads",
    "badgeColor": "#4285F4",
    "description": "Helps you compare PPC tools for your needs.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\u2696\ufe0f"
      },
      {
        "id": "features",
        "name": "Features",
        "icon": "\ud83d\udccb"
      },
      {
        "id": "pricing",
        "name": "Pricing",
        "icon": "\ud83d\udcb0"
      },
      {
        "id": "verdict",
        "name": "Verdict",
        "icon": "\u2705"
      }
    ],
    "tips": [
      {
        "title": "Define Your Needs",
        "desc": "List must-have features before comparing tools."
      },
      {
        "title": "Consider Scale",
        "desc": "Mention account size\u2014some tools are better for large accounts."
      },
      {
        "title": "Check Integrations",
        "desc": "Ensure the tool connects with your existing stack."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "What are you looking for?",
        "type": "textarea",
        "placeholder": "e.g. Optmyzr or Adalysis for a 3-person agency, mainly ad testing.",
        "required": true
      },
      {
        "name": "tools",
        "label": "Tools to Compare",
        "type": "text",
        "placeholder": "e.g. Adalysis, Optmyzr, WordStream, SEMrush",
        "required": false
      },
      {
        "name": "budget",
        "label": "Tool Budget",
        "type": "select",
        "options": [
          "Free Only",
          "Under $50/mo",
          "$50-$200/mo",
          "$200-$500/mo",
          "$500+/mo"
        ],
        "required": false
      }
    ],
    "output": "What matters for you; a table of tool, good for, weak for and questions to ask; recommendation with the reason. Say that prices and features change and must be checked on each site.",
    "variations": 1
  },
  {
    "slug": "google-ads-editor-alternative",
    "name": "Google Ads Editor Alternative",
    "badge": "Google Ads",
    "badgeColor": "#4285F4",
    "description": "Prepares bulk edits you can paste into Google Ads Editor.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\u270f\ufe0f"
      },
      {
        "id": "bulk-edit",
        "name": "Bulk Edit",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "import",
        "name": "Import",
        "icon": "\ud83d\udcc2"
      },
      {
        "id": "preview",
        "name": "Preview",
        "icon": "\ud83d\udc41\ufe0f"
      }
    ],
    "tips": [
      {
        "title": "Prepare CSV Format",
        "desc": "Use Campaign, Ad Group, Headline, Description columns in your CSV."
      },
      {
        "title": "Preview Before Apply",
        "desc": "Always review bulk changes before pushing them live."
      },
      {
        "title": "Backup First",
        "desc": "Export current account state before making mass edits."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "What bulk edits do you need?",
        "type": "textarea",
        "placeholder": "e.g. Change \"Free quote\" to \"Free estimate\" in 30 ads, raise bids 10%.",
        "required": true
      },
      {
        "name": "editType",
        "label": "Edit Type",
        "type": "select",
        "options": [
          "Ad Copy Updates",
          "Keyword Changes",
          "Bid Adjustments",
          "URL Updates",
          "New Campaign Creation",
          "RSA Management"
        ],
        "required": true
      },
      {
        "name": "scale",
        "label": "Scale",
        "type": "select",
        "options": [
          "Under 100 items",
          "100-500 items",
          "500-2000 items",
          "2000+ items"
        ],
        "required": false
      }
    ],
    "output": "A table or CSV in a code block with the columns Google Ads Editor needs; the steps to import; a check before posting; how to undo.",
    "variations": 1
  },
  {
    "slug": "google-ads-quality-score",
    "name": "Quality Score Analyzer",
    "badge": "Grader",
    "badgeColor": "#EA4335",
    "description": "Explains your Quality Scores and how to raise them.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\u2b50"
      },
      {
        "id": "ctr",
        "name": "Expected CTR",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "relevance",
        "name": "Ad Relevance",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "landing",
        "name": "Landing Page",
        "icon": "\ud83c\udf10"
      }
    ],
    "tips": [
      {
        "title": "Include Keywords",
        "desc": "List your top keywords with their current Quality Scores."
      },
      {
        "title": "Share Ad Copy",
        "desc": "Paste actual ad text so we can check keyword-to-ad relevance."
      },
      {
        "title": "Add Landing URL",
        "desc": "Include your landing page URL for page experience analysis."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Keywords & Quality Scores",
        "type": "textarea",
        "placeholder": "List your keywords with current scores, e.g.:\nrunning shoes - QS: 5\nbuy sneakers online - QS: 3\nathletic footwear - QS: 7",
        "required": true
      },
      {
        "name": "landingUrl",
        "label": "Landing Page URL",
        "type": "text",
        "placeholder": "https://yoursite.com/landing-page",
        "required": false
      },
      {
        "name": "adCopy",
        "label": "Current Ad Headlines",
        "type": "text",
        "placeholder": "Your main ad headlines separated by |",
        "required": false
      },
      {
        "name": "industry",
        "label": "Industry",
        "type": "text",
        "placeholder": "e.g. ecommerce, SaaS, local services",
        "required": false
      }
    ],
    "output": "Average worked out from the input; a table of keyword, score, likely weak part and fix; better headlines up to 30 characters; page changes; what to fix first.",
    "variations": 1
  },
  {
    "slug": "google-ads-manager",
    "name": "Google Ads Campaign Manager",
    "badge": "Campaign",
    "badgeColor": "#4285F4",
    "description": "Reviews your Google Ads and gives this week's plan.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83c\udfe0"
      },
      {
        "id": "campaigns",
        "name": "Campaigns",
        "icon": "\ud83d\udccb"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\u26a1"
      },
      {
        "id": "report",
        "name": "Report",
        "icon": "\ud83d\udcca"
      }
    ],
    "tips": [
      {
        "title": "List All Campaigns",
        "desc": "Include campaign names, types, and current performance."
      },
      {
        "title": "Set Clear KPIs",
        "desc": "Define target CPA, ROAS, or conversion goals per campaign."
      },
      {
        "title": "Note Constraints",
        "desc": "Mention any budget limits or bidding restrictions."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Campaign Overview",
        "type": "textarea",
        "placeholder": "e.g. Search: $900, 30 leads. PMax: $700, 9 leads. Want more leads.",
        "required": true
      },
      {
        "name": "campaignType",
        "label": "Campaign Type",
        "type": "select",
        "options": [
          "Search",
          "Display",
          "Shopping",
          "Performance Max",
          "Video",
          "App",
          "All Types"
        ],
        "required": true
      },
      {
        "name": "goal",
        "label": "Primary Goal",
        "type": "select",
        "options": [
          "Increase Conversions",
          "Lower CPA",
          "Improve ROAS",
          "Scale Spend",
          "Launch New Campaign"
        ],
        "required": false
      },
      {
        "name": "monthlySpend",
        "label": "Monthly Spend ($)",
        "type": "number",
        "placeholder": "5000",
        "required": false
      }
    ],
    "output": "A table of campaign, result and decision; changes with amounts; ad text to add; negatives; checks by day for the week.",
    "variations": 1
  },
  {
    "slug": "monitoring",
    "name": "PPC Performance Monitor",
    "badge": "Google Ads",
    "badgeColor": "#4285F4",
    "description": "Sets what to watch in Google Ads and when to worry.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udc41\ufe0f"
      },
      {
        "id": "alerts",
        "name": "Alerts",
        "icon": "\ud83d\udd14"
      },
      {
        "id": "trends",
        "name": "Trends",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "settings",
        "name": "Settings",
        "icon": "\u2699\ufe0f"
      }
    ],
    "tips": [
      {
        "title": "Set Thresholds",
        "desc": "Define what % change triggers an alert (e.g. CPA up 30%)."
      },
      {
        "title": "Monitor Daily Spend",
        "desc": "Track budget pacing to avoid end-of-month overspend."
      },
      {
        "title": "Watch Conversion Tracking",
        "desc": "Alert on conversion drops\u2014often signals a tracking issue."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "What do you want to monitor?",
        "type": "textarea",
        "placeholder": "e.g. Two campaigns, 10 leads a day, CPA $30.",
        "required": true
      },
      {
        "name": "metric",
        "label": "Primary Metric",
        "type": "select",
        "options": [
          "CPA",
          "ROAS",
          "CTR",
          "Conversion Rate",
          "Impression Share",
          "Budget Pacing",
          "All Metrics"
        ],
        "required": true
      },
      {
        "name": "threshold",
        "label": "Alert Threshold (%)",
        "type": "number",
        "placeholder": "20",
        "required": false
      },
      {
        "name": "frequency",
        "label": "Check Frequency",
        "type": "select",
        "options": [
          "Hourly",
          "Every 6 Hours",
          "Daily",
          "Weekly"
        ],
        "required": false
      }
    ],
    "output": "A table of metric, normal, warning and what to do, using the numbers given; daily and weekly checks; how to create the alert in Google Ads. Say that this tool does not watch the account.",
    "variations": 1
  },
  {
    "slug": "performance-max",
    "name": "Performance Max Optimizer",
    "badge": "Campaign",
    "badgeColor": "#4285F4",
    "description": "Improves your Performance Max campaign.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\ude80"
      },
      {
        "id": "assets",
        "name": "Assets",
        "icon": "\ud83d\uddbc\ufe0f"
      },
      {
        "id": "audiences",
        "name": "Audiences",
        "icon": "\ud83d\udc65"
      },
      {
        "id": "insights",
        "name": "Insights",
        "icon": "\ud83d\udca1"
      }
    ],
    "tips": [
      {
        "title": "Share Asset Groups",
        "desc": "List your asset groups and their performance metrics."
      },
      {
        "title": "Include Audience Signals",
        "desc": "Mention your custom segments and audience signals."
      },
      {
        "title": "Note Conversion Actions",
        "desc": "Specify which conversions you're optimizing for."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "PMax Campaign Details",
        "type": "textarea",
        "placeholder": "e.g. Furniture, 2 asset groups, $80 a day, ROAS 2, target 4.",
        "required": true
      },
      {
        "name": "objective",
        "label": "Campaign Objective",
        "type": "select",
        "options": [
          "Online Sales",
          "Lead Generation",
          "Store Visits",
          "Brand Awareness"
        ],
        "required": true
      },
      {
        "name": "assetGroups",
        "label": "Number of Asset Groups",
        "type": "number",
        "placeholder": "5",
        "required": false
      },
      {
        "name": "budget",
        "label": "Daily Budget ($)",
        "type": "number",
        "placeholder": "100",
        "required": false
      }
    ],
    "output": "Diagnosis; asset groups to create with theme; headlines up to 30, long headlines up to 90 and descriptions up to 90; audience signals; images needed; what to check after two weeks.",
    "variations": 1
  },
  {
    "slug": "ppc-ad-management-tools",
    "name": "Ad Management Suite",
    "badge": "Google Ads",
    "badgeColor": "#4285F4",
    "description": "Writes responsive search ads ready to paste.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "create",
        "name": "Create",
        "icon": "\u2728"
      },
      {
        "id": "test",
        "name": "Test",
        "icon": "\ud83d\udd2c"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\u26a1"
      }
    ],
    "tips": [
      {
        "title": "Include Brand Voice",
        "desc": "Describe your brand tone: professional, casual, urgent, etc."
      },
      {
        "title": "Add Competitors",
        "desc": "List competitor names so we can differentiate your messaging."
      },
      {
        "title": "Mention USPs",
        "desc": "Share unique selling points to highlight in ad copy."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Ad Brief",
        "type": "textarea",
        "placeholder": "e.g. Emergency locksmith in Leeds, 30 minutes, fixed price, 24 hours.",
        "required": true
      },
      {
        "name": "adType",
        "label": "Ad Type",
        "type": "select",
        "options": [
          "Responsive Search Ads",
          "Display Ads",
          "Video Ads",
          "Shopping Ads",
          "All Types"
        ],
        "required": true
      },
      {
        "name": "tone",
        "label": "Brand Tone",
        "type": "select",
        "options": [
          "Professional",
          "Casual",
          "Urgent",
          "Friendly",
          "Technical",
          "Luxury"
        ],
        "required": false
      },
      {
        "name": "cta",
        "label": "Call to Action",
        "type": "text",
        "placeholder": "e.g. Get Free Quote, Shop Now, Start Trial",
        "required": false
      }
    ],
    "output": "Fifteen headlines up to 30 characters and four descriptions up to 90 in a table with character counts; which to pin; extensions to add.",
    "variations": 1
  },
  {
    "slug": "ppc-audit-analysis-tools",
    "name": "PPC Audit & Analysis",
    "badge": "Audit",
    "badgeColor": "#FBBC05",
    "description": "Goes deep into your PPC structure.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "structure",
        "name": "Structure",
        "icon": "\ud83c\udfd7\ufe0f"
      },
      {
        "id": "keywords",
        "name": "Keywords",
        "icon": "\ud83d\udd11"
      },
      {
        "id": "actions",
        "name": "Actions",
        "icon": "\u2705"
      }
    ],
    "tips": [
      {
        "title": "Export Campaign Data",
        "desc": "Share campaign and ad group names for structural analysis."
      },
      {
        "title": "Include Search Terms",
        "desc": "Export your search terms report for keyword gap analysis."
      },
      {
        "title": "Note Recent Changes",
        "desc": "Mention any recent strategy or structural changes."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Account Overview",
        "type": "textarea",
        "placeholder": "e.g. 3 campaigns, ad groups with 40 keywords each, broad match, target CPA.",
        "required": true
      },
      {
        "name": "auditScope",
        "label": "Audit Scope",
        "type": "select",
        "options": [
          "Full Account",
          "Specific Campaigns",
          "Keywords Only",
          "Ad Copy Only",
          "Landing Pages"
        ],
        "required": true
      },
      {
        "name": "mainIssue",
        "label": "Biggest Concern",
        "type": "text",
        "placeholder": "e.g. CPA too high, low conversion rate, wasted spend",
        "required": false
      },
      {
        "name": "accountAge",
        "label": "Account Age",
        "type": "select",
        "options": [
          "Less than 3 months",
          "3-12 months",
          "1-3 years",
          "3+ years"
        ],
        "required": false
      }
    ],
    "output": "A table of structure, keywords, negatives, ads and bidding with finding and fix; proposed structure; order of work by week.",
    "variations": 1
  },
  {
    "slug": "ppc-audits-rule-engine",
    "name": "PPC Rule Engine",
    "badge": "Google Ads",
    "badgeColor": "#4285F4",
    "description": "Writes audit rules that flag problems.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcd0"
      },
      {
        "id": "rules",
        "name": "Rules",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "results",
        "name": "Results",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "schedule",
        "name": "Schedule",
        "icon": "\ud83d\udd50"
      }
    ],
    "tips": [
      {
        "title": "Define Clear Conditions",
        "desc": "Use specific thresholds: CPA > $50 AND Conversions < 2."
      },
      {
        "title": "Layer Multiple Rules",
        "desc": "Combine conditions for more precise issue detection."
      },
      {
        "title": "Set Priority Levels",
        "desc": "Flag critical issues differently from warnings."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Rule Requirements",
        "type": "textarea",
        "placeholder": "e.g. Flag keywords with CPA over $50 and fewer than 5 conversions in 30 days.",
        "required": true
      },
      {
        "name": "entity",
        "label": "Apply To",
        "type": "select",
        "options": [
          "Keywords",
          "Ads",
          "Ad Groups",
          "Campaigns",
          "All Levels"
        ],
        "required": true
      },
      {
        "name": "action",
        "label": "When Triggered",
        "type": "select",
        "options": [
          "Send Alert",
          "Auto-Pause",
          "Adjust Bid",
          "Flag for Review"
        ],
        "required": false
      }
    ],
    "output": "A table of rule, condition, level, period and what to do; the same as a filter to save in Google Ads; rules you may also need.",
    "variations": 1
  },
  {
    "slug": "ppc-bid-management-tools",
    "name": "Bid Management Tool",
    "badge": "Budget",
    "badgeColor": "#34A853",
    "description": "Chooses your bid strategy and targets.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcb5"
      },
      {
        "id": "strategy",
        "name": "Strategy",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "adjustments",
        "name": "Adjustments",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "results",
        "name": "Results",
        "icon": "\ud83d\udcc8"
      }
    ],
    "tips": [
      {
        "title": "Set Target CPA/ROAS",
        "desc": "Define your target metrics before adjusting bids."
      },
      {
        "title": "Analyze by Device",
        "desc": "Mobile, desktop, and tablet often need different bids."
      },
      {
        "title": "Check Auction Insights",
        "desc": "Know your competitors' impression share before bidding up."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Bidding Overview",
        "type": "textarea",
        "placeholder": "e.g. Manual CPC, 45 conversions a month, CPA $38, want $30.",
        "required": true
      },
      {
        "name": "strategy",
        "label": "Bidding Strategy",
        "type": "select",
        "options": [
          "Target CPA",
          "Target ROAS",
          "Maximize Conversions",
          "Maximize Clicks",
          "Manual CPC",
          "Enhanced CPC"
        ],
        "required": true
      },
      {
        "name": "targetCpa",
        "label": "Target CPA ($)",
        "type": "number",
        "placeholder": "25",
        "required": false
      },
      {
        "name": "targetRoas",
        "label": "Target ROAS (%)",
        "type": "number",
        "placeholder": "400",
        "required": false
      }
    ],
    "output": "The strategy to use and why; starting target worked out from your numbers; device, place and time advice; change plan; when to go back.",
    "variations": 1
  },
  {
    "slug": "ppc-bidding-tools",
    "name": "Smart Bidding Optimizer",
    "badge": "Budget",
    "badgeColor": "#34A853",
    "description": "Tunes Smart Bidding from your results.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83e\udde0"
      },
      {
        "id": "analysis",
        "name": "Analysis",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "recommend",
        "name": "Recommendations",
        "icon": "\ud83d\udca1"
      },
      {
        "id": "apply",
        "name": "Apply",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Wait for Learning",
        "desc": "Smart Bidding needs 2-4 weeks of data to optimize properly."
      },
      {
        "title": "Check Conversion Lag",
        "desc": "Account for delayed conversions when evaluating performance."
      },
      {
        "title": "Use Portfolio Strategies",
        "desc": "Group similar campaigns under one portfolio bid strategy."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Current Bidding Setup",
        "type": "textarea",
        "placeholder": "e.g. Target CPA $40, real CPA $55, sales come 7 days after the click.",
        "required": true
      },
      {
        "name": "conversionAction",
        "label": "Primary Conversion",
        "type": "text",
        "placeholder": "e.g. Purchase, Lead Form, Phone Call",
        "required": true
      },
      {
        "name": "conversionLag",
        "label": "Average Conversion Lag",
        "type": "select",
        "options": [
          "Same Day",
          "1-3 Days",
          "3-7 Days",
          "7-14 Days",
          "14+ Days"
        ],
        "required": false
      }
    ],
    "output": "What the gap means; how conversion delay affects it; new target with the reason; what not to change for two weeks; check list.",
    "variations": 1
  },
  {
    "slug": "ppc-campaign-builder",
    "name": "PPC Campaign Builder",
    "badge": "Campaign",
    "badgeColor": "#4285F4",
    "description": "Builds a complete Google campaign on paper.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83c\udfd7\ufe0f"
      },
      {
        "id": "structure",
        "name": "Structure",
        "icon": "\ud83d\udccb"
      },
      {
        "id": "ads",
        "name": "Ads",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "review",
        "name": "Review",
        "icon": "\u2705"
      }
    ],
    "tips": [
      {
        "title": "Start with Products",
        "desc": "List your products/services for automatic ad group creation."
      },
      {
        "title": "Include Locations",
        "desc": "Specify target locations for geo-targeted campaigns."
      },
      {
        "title": "Set Match Types",
        "desc": "Define preferred keyword match types for each ad group."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Campaign Brief",
        "type": "textarea",
        "placeholder": "e.g. Yoga studio in Austin, trial class $10, $30 a day.",
        "required": true
      },
      {
        "name": "campaignType",
        "label": "Campaign Type",
        "type": "select",
        "options": [
          "Search",
          "Shopping",
          "Display",
          "Performance Max",
          "Video"
        ],
        "required": true
      },
      {
        "name": "location",
        "label": "Target Location",
        "type": "text",
        "placeholder": "e.g. United States, New York, London",
        "required": false
      },
      {
        "name": "budget",
        "label": "Daily Budget ($)",
        "type": "number",
        "placeholder": "50",
        "required": false
      },
      {
        "name": "matchType",
        "label": "Keyword Match Type",
        "type": "select",
        "options": [
          "Broad Match",
          "Phrase Match",
          "Exact Match",
          "Mix of All"
        ],
        "required": false
      }
    ],
    "output": "Campaign settings; ad groups in a table with keywords and match types; negatives; headlines up to 30 and descriptions up to 90; extensions; launch order.",
    "variations": 1
  },
  {
    "slug": "ppc-keyword-analysis-tool",
    "name": "Keyword Analysis Tool",
    "badge": "Google Ads",
    "badgeColor": "#4285F4",
    "description": "Analyses your keyword list and what to do with it.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udd11"
      },
      {
        "id": "performance",
        "name": "Performance",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "gaps",
        "name": "Gaps",
        "icon": "\ud83d\udd73\ufe0f"
      },
      {
        "id": "expand",
        "name": "Expand",
        "icon": "\ud83d\udcc8"
      }
    ],
    "tips": [
      {
        "title": "Export Keywords",
        "desc": "Share your keyword list with match types and metrics."
      },
      {
        "title": "Include Search Terms",
        "desc": "Add search term data for real query analysis."
      },
      {
        "title": "Set Conversion Window",
        "desc": "Use 30+ day data for accurate conversion attribution."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Keywords to Analyze",
        "type": "textarea",
        "placeholder": "Paste one keyword per line, with cost and conversions if you have them.",
        "required": true
      },
      {
        "name": "analysisType",
        "label": "Analysis Type",
        "type": "select",
        "options": [
          "Performance Review",
          "Keyword Cannibalization",
          "New Opportunities",
          "Negative Keyword Mining",
          "Match Type Analysis"
        ],
        "required": true
      },
      {
        "name": "industry",
        "label": "Industry",
        "type": "text",
        "placeholder": "e.g. ecommerce, SaaS, legal, healthcare",
        "required": false
      },
      {
        "name": "targetCpa",
        "label": "Target CPA ($)",
        "type": "number",
        "placeholder": "25",
        "required": false
      }
    ],
    "output": "A table of keyword, intent, problem and action; overlapping keywords; ideas to add; match type advice.",
    "variations": 1
  },
  {
    "slug": "ppc-optimization-tools",
    "name": "PPC Optimization Suite",
    "badge": "PPC Optimization",
    "badgeColor": "#EA4335",
    "description": "Ranks the best next steps for your PPC.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\u26a1"
      },
      {
        "id": "quick-wins",
        "name": "Quick Wins",
        "icon": "\ud83c\udfc6"
      },
      {
        "id": "advanced",
        "name": "Advanced",
        "icon": "\ud83d\udd27"
      },
      {
        "id": "roadmap",
        "name": "Roadmap",
        "icon": "\ud83d\uddfa\ufe0f"
      }
    ],
    "tips": [
      {
        "title": "Start with Quick Wins",
        "desc": "Focus on high-impact, low-effort changes first."
      },
      {
        "title": "Share Performance Data",
        "desc": "Include CTR, CPA, and ROAS for the last 30 days."
      },
      {
        "title": "Note Your Goals",
        "desc": "Specify if you want more volume or better efficiency."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Current Performance",
        "type": "textarea",
        "placeholder": "e.g. $3,000, 50 sales, CPA $60, CTR 2%, page 1.5%.",
        "required": true
      },
      {
        "name": "goal",
        "label": "Optimization Goal",
        "type": "select",
        "options": [
          "Lower CPA",
          "Higher ROAS",
          "More Conversions",
          "Better Quality Scores",
          "Scale Spend Efficiently"
        ],
        "required": true
      },
      {
        "name": "spend",
        "label": "Monthly Spend ($)",
        "type": "number",
        "placeholder": "5000",
        "required": false
      },
      {
        "name": "currentCpa",
        "label": "Current CPA ($)",
        "type": "number",
        "placeholder": "30",
        "required": false
      }
    ],
    "output": "A ranked table of step, why, effect and effort across bids, keywords, ads, audience and page; the first three explained.",
    "variations": 1
  },
  {
    "slug": "ppc-performance-boost",
    "name": "Performance Booster",
    "badge": "PPC Optimization",
    "badgeColor": "#EA4335",
    "description": "Finds quick wins for this week.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\ude80"
      },
      {
        "id": "actions",
        "name": "Actions",
        "icon": "\u26a1"
      },
      {
        "id": "impact",
        "name": "Impact",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "track",
        "name": "Track",
        "icon": "\ud83d\udcca"
      }
    ],
    "tips": [
      {
        "title": "Focus on Top Campaigns",
        "desc": "Boosting your top 3 campaigns will have the biggest impact."
      },
      {
        "title": "Check Device Performance",
        "desc": "Often a quick device bid adjustment can save 20%+ spend."
      },
      {
        "title": "Review Search Terms Weekly",
        "desc": "Adding negatives from search terms is the #1 quick win."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "What needs boosting?",
        "type": "textarea",
        "placeholder": "e.g. CPA went from $30 to $52 in two weeks after new ads.",
        "required": true
      },
      {
        "name": "timeframe",
        "label": "Timeframe",
        "type": "select",
        "options": [
          "This Week",
          "This Month",
          "Next 90 Days"
        ],
        "required": false
      },
      {
        "name": "campaignNames",
        "label": "Campaign Names",
        "type": "text",
        "placeholder": "List your top campaigns to focus on",
        "required": false
      }
    ],
    "output": "Most likely cause from the facts; three quick changes, each under 30 minutes; what to check tomorrow and in a week; what to leave alone.",
    "variations": 1
  },
  {
    "slug": "ppc-performance-monitoring-tools",
    "name": "Performance Monitoring Dashboard",
    "badge": "Analytics",
    "badgeColor": "#4285F4",
    "description": "Plans how to keep an eye on your PPC accounts.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "kpis",
        "name": "KPIs",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "anomalies",
        "name": "Anomalies",
        "icon": "\u26a0\ufe0f"
      },
      {
        "id": "trends",
        "name": "Trends",
        "icon": "\ud83d\udcc8"
      }
    ],
    "tips": [
      {
        "title": "Define Core KPIs",
        "desc": "Pick 3-5 metrics that align with your business goals."
      },
      {
        "title": "Set Comparison Periods",
        "desc": "Compare week-over-week and month-over-month for context."
      },
      {
        "title": "Include All Accounts",
        "desc": "Monitor all ad accounts in one view for efficiency."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Monitoring Needs",
        "type": "textarea",
        "placeholder": "e.g. 5 clients, want to spot spend jumps and lead drops.",
        "required": true
      },
      {
        "name": "accounts",
        "label": "Number of Accounts",
        "type": "number",
        "placeholder": "3",
        "required": false
      },
      {
        "name": "reportFrequency",
        "label": "Report Frequency",
        "type": "select",
        "options": [
          "Daily Summary",
          "Weekly Report",
          "Monthly Report",
          "Real-time Alerts"
        ],
        "required": false
      }
    ],
    "output": "A table of metric, limit, how often and who acts; a one-page check sheet; weekly summary template. Say that it plans and does not watch accounts.",
    "variations": 1
  },
  {
    "slug": "ppc-quality-score",
    "name": "Quality Score Improver",
    "badge": "Grader",
    "badgeColor": "#EA4335",
    "description": "Builds a Quality Score plan by component.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\u2b50"
      },
      {
        "id": "history",
        "name": "QS History",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "components",
        "name": "Components",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "plan",
        "name": "Action Plan",
        "icon": "\ud83d\udccb"
      }
    ],
    "tips": [
      {
        "title": "Track QS Over Time",
        "desc": "Quality Score changes are gradual\u2014track weekly trends."
      },
      {
        "title": "Fix Lowest Component First",
        "desc": "Improving 'Below Average' components has the highest impact."
      },
      {
        "title": "Tighten Ad Groups",
        "desc": "Smaller, themed ad groups naturally improve ad relevance."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Quality Score Data",
        "type": "textarea",
        "placeholder": "List keywords with their QS and components:\nKeyword - QS: X - CTR: Above/Below - Relevance: Above/Below - Landing: Above/Below",
        "required": true
      },
      {
        "name": "avgQs",
        "label": "Average Quality Score",
        "type": "number",
        "placeholder": "5",
        "required": false
      },
      {
        "name": "priority",
        "label": "Priority Component",
        "type": "select",
        "options": [
          "Expected CTR",
          "Ad Relevance",
          "Landing Page Experience",
          "All Components"
        ],
        "required": false
      }
    ],
    "output": "A table of keyword, component below average and fix; average score worked out; groups with the same problem; four-week plan.",
    "variations": 1
  },
  {
    "slug": "ppc-reporting-solution",
    "name": "PPC Report Generator",
    "badge": "Analytics",
    "badgeColor": "#4285F4",
    "description": "Writes a PPC report for your client or boss.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcc4"
      },
      {
        "id": "data",
        "name": "Data",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "insights",
        "name": "Insights",
        "icon": "\ud83d\udca1"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "Know Your Audience",
        "desc": "Executive reports need different depth than team reports."
      },
      {
        "title": "Lead with Results",
        "desc": "Start with conversions and revenue, not impressions."
      },
      {
        "title": "Add Context",
        "desc": "Explain why metrics changed, not just what changed."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Report Brief",
        "type": "textarea",
        "placeholder": "Paste spend, clicks, leads and sales for this period and the last.",
        "required": true
      },
      {
        "name": "period",
        "label": "Reporting Period",
        "type": "select",
        "options": [
          "Last 7 Days",
          "Last 30 Days",
          "Last Quarter",
          "Year-to-Date",
          "Custom Range"
        ],
        "required": true
      },
      {
        "name": "audience",
        "label": "Report Audience",
        "type": "select",
        "options": [
          "Client/Executive",
          "Marketing Team",
          "Internal Review",
          "Investor/Board"
        ],
        "required": false
      },
      {
        "name": "format",
        "label": "Output Format",
        "type": "select",
        "options": [
          "PDF Report",
          "Dashboard",
          "Spreadsheet",
          "Slide Deck"
        ],
        "required": false
      }
    ],
    "output": "Summary; a table with change; what worked; what did not; what you will do; notes for the reader chosen.",
    "variations": 1
  },
  {
    "slug": "ppc-reporting-tools",
    "name": "Automated Reporting Suite",
    "badge": "Analytics",
    "badgeColor": "#4285F4",
    "description": "Sets up your regular PPC report.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "templates",
        "name": "Templates",
        "icon": "\ud83d\udccb"
      },
      {
        "id": "schedule",
        "name": "Schedule",
        "icon": "\ud83d\udd50"
      },
      {
        "id": "deliver",
        "name": "Deliver",
        "icon": "\ud83d\udce7"
      }
    ],
    "tips": [
      {
        "title": "Use Templates",
        "desc": "Start with a proven template and customize from there."
      },
      {
        "title": "Schedule Consistently",
        "desc": "Weekly reports build trust and keep stakeholders informed."
      },
      {
        "title": "Include Action Items",
        "desc": "End each report with 3-5 recommended next steps."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Reporting Setup",
        "type": "textarea",
        "placeholder": "e.g. Weekly for the owner: spend, calls, cost per call.",
        "required": true
      },
      {
        "name": "frequency",
        "label": "Report Frequency",
        "type": "select",
        "options": [
          "Daily",
          "Weekly",
          "Bi-Weekly",
          "Monthly"
        ],
        "required": true
      },
      {
        "name": "recipients",
        "label": "Email Recipients",
        "type": "text",
        "placeholder": "team@company.com, client@email.com",
        "required": false
      }
    ],
    "output": "Report template with sections and sample wording; metrics with their meaning; timetable; how to fill it in 15 minutes. Say that the report is not sent automatically.",
    "variations": 1
  },
  {
    "slug": "ppc-search-term-analysis",
    "name": "Search Term Analyzer",
    "badge": "Google Ads",
    "badgeColor": "#4285F4",
    "description": "Finds waste and new keywords in your search terms.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "waste",
        "name": "Wasted Spend",
        "icon": "\ud83d\udcb8"
      },
      {
        "id": "opportunities",
        "name": "Opportunities",
        "icon": "\ud83d\udc8e"
      },
      {
        "id": "negatives",
        "name": "Negatives",
        "icon": "\ud83d\udeab"
      }
    ],
    "tips": [
      {
        "title": "Export Full Report",
        "desc": "Use 90+ days of search term data for comprehensive analysis."
      },
      {
        "title": "Group by Theme",
        "desc": "Cluster similar search terms to spot trends and patterns."
      },
      {
        "title": "Check Low-Volume Terms",
        "desc": "Many small wasteful queries add up to significant spend."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Search Terms",
        "type": "textarea",
        "placeholder": "Paste search term, cost and conversions.",
        "required": true
      },
      {
        "name": "goal",
        "label": "Analysis Goal",
        "type": "select",
        "options": [
          "Find Wasted Spend",
          "Discover New Keywords",
          "Build Negative Lists",
          "Match Type Analysis",
          "Full Analysis"
        ],
        "required": true
      },
      {
        "name": "spend",
        "label": "Monthly Search Spend ($)",
        "type": "number",
        "placeholder": "3000",
        "required": false
      }
    ],
    "output": "A table of term, decision and match type; waste added up; negatives ready to copy; new keywords with ad group.",
    "variations": 1
  },
  {
    "slug": "scientific-ad-testing",
    "name": "Scientific Ad Testing",
    "badge": "Google Ads",
    "badgeColor": "#4285F4",
    "description": "Checks whether your ad test has a real winner.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udd2c"
      },
      {
        "id": "setup",
        "name": "Test Setup",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "results",
        "name": "Results",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "winner",
        "name": "Winner",
        "icon": "\ud83c\udfc6"
      }
    ],
    "tips": [
      {
        "title": "Define Success Metric",
        "desc": "Choose one primary metric: CTR, conversion rate, or CPI."
      },
      {
        "title": "Run to Significance",
        "desc": "Don't stop tests early\u2014wait for 95%+ confidence level."
      },
      {
        "title": "Test Meaningful Differences",
        "desc": "Test different value props, not just word swaps."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Test Setup",
        "type": "textarea",
        "placeholder": "e.g. A: 5,000 views, 100 clicks, 8 sales. B: 5,100 views, 140 clicks, 9 sales.",
        "required": true
      },
      {
        "name": "metric",
        "label": "Primary Metric",
        "type": "select",
        "options": [
          "Click-Through Rate",
          "Conversion Rate",
          "Cost Per Conversion",
          "Revenue Per Impression",
          "Multi-Metric"
        ],
        "required": true
      },
      {
        "name": "confidence",
        "label": "Confidence Level",
        "type": "select",
        "options": [
          "90%",
          "95%",
          "99%"
        ],
        "required": false
      },
      {
        "name": "controlAd",
        "label": "Control Ad Headline",
        "type": "text",
        "placeholder": "Your current best-performing headline",
        "required": false
      }
    ],
    "output": "Rates for A and B with the sums; difference in percent; whether the data is enough, in plain words, with the method named; how much more data is needed; decision. Say that the result is approximate.",
    "variations": 1
  },
  {
    "slug": "ad-position-tool",
    "name": "Ad Position Analyzer",
    "badge": "Google Ads",
    "badgeColor": "#4285F4",
    "description": "Finds the position that pays best.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udccd"
      },
      {
        "id": "analysis",
        "name": "Analysis",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\u26a1"
      },
      {
        "id": "compare",
        "name": "Compare",
        "icon": "\u2696\ufe0f"
      }
    ],
    "tips": [
      {
        "title": "Position 1 Isn't Always Best",
        "desc": "Position 2-3 often delivers better CPA than top slot."
      },
      {
        "title": "Check by Campaign",
        "desc": "Optimal position varies by campaign type and keyword intent."
      },
      {
        "title": "Factor in Impression Share",
        "desc": "Low impression share may mean you're being outbid."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Campaign & Position Data",
        "type": "textarea",
        "placeholder": "e.g. Top of page: CPC $6, CPA $70. Lower: CPC $3, CPA $45.",
        "required": true
      },
      {
        "name": "goal",
        "label": "Position Goal",
        "type": "select",
        "options": [
          "Top of Page",
          "Absolute Top",
          "Cost-Efficient Position",
          "Maximum Visibility"
        ],
        "required": false
      },
      {
        "name": "budget",
        "label": "Monthly Budget ($)",
        "type": "number",
        "placeholder": "3000",
        "required": false
      }
    ],
    "output": "A table of position, cost and result; the best trade-off and why; bid change; note that Google now reports impression share at the top instead of average position.",
    "variations": 1
  },
  {
    "slug": "ad-ranking-tool",
    "name": "Ad Rank Calculator",
    "badge": "Google Ads",
    "badgeColor": "#4285F4",
    "description": "Explains your Ad Rank and how to raise it cheaply.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83c\udfc5"
      },
      {
        "id": "calculate",
        "name": "Calculate",
        "icon": "\ud83e\uddee"
      },
      {
        "id": "improve",
        "name": "Improve",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "compare",
        "name": "Compare",
        "icon": "\u2696\ufe0f"
      }
    ],
    "tips": [
      {
        "title": "Quality Score Matters Most",
        "desc": "A QS increase from 5 to 7 can reduce CPC by 28%."
      },
      {
        "title": "Use All Extensions",
        "desc": "Ad extensions boost Ad Rank without increasing your bid."
      },
      {
        "title": "Check Competitors",
        "desc": "Use Auction Insights to see who you're competing against."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Ad Rank Details",
        "type": "textarea",
        "placeholder": "e.g. Bid $3, Quality Score 5, rival seems to bid $4, no sitelinks.",
        "required": true
      },
      {
        "name": "currentBid",
        "label": "Current Max CPC ($)",
        "type": "number",
        "placeholder": "2.50",
        "required": false
      },
      {
        "name": "qualityScore",
        "label": "Average Quality Score",
        "type": "number",
        "placeholder": "6",
        "required": false
      },
      {
        "name": "extensions",
        "label": "Active Extensions",
        "type": "text",
        "placeholder": "e.g. Sitelinks, Callouts, Structured Snippets, Call",
        "required": false
      }
    ],
    "output": "What lifts rank in your case; a simple comparison of raising bid or quality, labelled as simplified; extensions to add with text; order of steps.",
    "variations": 1
  },
  {
    "slug": "adwords-keyword-tool",
    "name": "Google Ads Keyword Planner",
    "badge": "Google Ads",
    "badgeColor": "#4285F4",
    "description": "Suggests keywords for your Google campaign.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udd11"
      },
      {
        "id": "discover",
        "name": "Discover",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "analyze",
        "name": "Analyze",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "Start with Seed Keywords",
        "desc": "Enter 3-5 core terms related to your product/service."
      },
      {
        "title": "Check Competitor URLs",
        "desc": "Enter competitor websites to find keywords they're targeting."
      },
      {
        "title": "Filter by Intent",
        "desc": "Focus on commercial/transactional keywords for better ROI."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Seed Keywords or URL",
        "type": "textarea",
        "placeholder": "e.g. wedding cake, birthday cake delivery, Seattle.",
        "required": true
      },
      {
        "name": "location",
        "label": "Target Location",
        "type": "text",
        "placeholder": "e.g. United States, United Kingdom, India",
        "required": false
      },
      {
        "name": "matchType",
        "label": "Match Type",
        "type": "select",
        "options": [
          "Broad Match",
          "Phrase Match",
          "Exact Match"
        ],
        "required": false
      },
      {
        "name": "maxCpc",
        "label": "Max CPC Budget ($)",
        "type": "number",
        "placeholder": "5",
        "required": false
      }
    ],
    "output": "A table of keyword, match type, intent and ad group; negatives; headlines for the best group. No volumes or CPC figures; say to check them in Keyword Planner.",
    "variations": 1
  },
  {
    "slug": "ctr-optimizer",
    "name": "CTR Optimization Tool",
    "badge": "PPC Optimization",
    "badgeColor": "#EA4335",
    "description": "Finds why people do not click and rewrites the ad.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "analysis",
        "name": "Analysis",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "fixes",
        "name": "Fixes",
        "icon": "\ud83d\udd27"
      },
      {
        "id": "predict",
        "name": "Predict",
        "icon": "\ud83c\udfaf"
      }
    ],
    "tips": [
      {
        "title": "Share Current CTR",
        "desc": "Include campaign and ad group level CTR for targeted advice."
      },
      {
        "title": "Include Industry Benchmarks",
        "desc": "Mention your industry so we can compare against averages."
      },
      {
        "title": "Test Headlines First",
        "desc": "Headlines drive 80% of CTR\u2014focus optimization there."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "CTR Data",
        "type": "textarea",
        "placeholder": "e.g. CTR 1.6%. Headline: \"Quality Services\". Keyword: gutter cleaning.",
        "required": true
      },
      {
        "name": "currentCtr",
        "label": "Current Average CTR (%)",
        "type": "number",
        "placeholder": "3.5",
        "required": false
      },
      {
        "name": "adType",
        "label": "Ad Format",
        "type": "select",
        "options": [
          "Responsive Search Ads",
          "Expanded Text Ads",
          "Display Ads",
          "Shopping Ads",
          "Video Ads"
        ],
        "required": false
      }
    ],
    "output": "Reasons in order; before and after for each line with character counts; extensions to add; test plan.",
    "variations": 1
  },
  {
    "slug": "dki-tool",
    "name": "Dynamic Keyword Insertion Tool",
    "badge": "Google Ads",
    "badgeColor": "#4285F4",
    "description": "Writes ads with keyword insertion that read well.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udd04"
      },
      {
        "id": "generate",
        "name": "Generate",
        "icon": "\u2728"
      },
      {
        "id": "preview",
        "name": "Preview",
        "icon": "\ud83d\udc41\ufe0f"
      },
      {
        "id": "best-practices",
        "name": "Best Practices",
        "icon": "\ud83d\udccb"
      }
    ],
    "tips": [
      {
        "title": "Always Set Fallback Text",
        "desc": "DKI needs a default when keyword is too long for the headline."
      },
      {
        "title": "Watch for Awkward Queries",
        "desc": "DKI can insert competitor names or misspellings into your ads."
      },
      {
        "title": "Use in Headlines Only",
        "desc": "DKI in headlines boosts relevance; in descriptions it often looks odd."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Ad Copy with DKI",
        "type": "textarea",
        "placeholder": "e.g. {KeyWord:Running Shoes} On Sale Today",
        "required": true
      },
      {
        "name": "keywords",
        "label": "Keywords to Test",
        "type": "text",
        "placeholder": "List keywords that will trigger DKI (comma separated)",
        "required": true
      },
      {
        "name": "fallback",
        "label": "Default Fallback Text",
        "type": "text",
        "placeholder": "Text to show when keyword is too long",
        "required": false
      }
    ],
    "output": "Headlines with correct {KeyWord:Default} code; how each keyword would look, with length check at 30 characters; keywords that read badly; when not to use it.",
    "variations": 1
  },
  {
    "slug": "google-trends-tool",
    "name": "Google Trends for PPC",
    "badge": "Google Ads",
    "badgeColor": "#4285F4",
    "description": "Helps you plan around seasons and check them in Google Trends.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "seasonal",
        "name": "Seasonal",
        "icon": "\ud83d\udcc5"
      },
      {
        "id": "geographic",
        "name": "Geographic",
        "icon": "\ud83c\udf0d"
      },
      {
        "id": "emerging",
        "name": "Emerging",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Plan 2-4 Weeks Ahead",
        "desc": "Ramp up budgets before demand peaks, not during them."
      },
      {
        "title": "Compare Related Terms",
        "desc": "Check multiple keyword variations to find rising alternatives."
      },
      {
        "title": "Use Geographic Data",
        "desc": "Allocate budget to regions where demand is growing fastest."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Keywords to Research",
        "type": "textarea",
        "placeholder": "e.g. air conditioner repair, heater repair",
        "required": true
      },
      {
        "name": "location",
        "label": "Target Market",
        "type": "text",
        "placeholder": "e.g. United States, Europe, Global",
        "required": false
      },
      {
        "name": "timeframe",
        "label": "Time Range",
        "type": "select",
        "options": [
          "Past 12 Months",
          "Past 5 Years",
          "Past 30 Days",
          "Real-Time (7 Days)"
        ],
        "required": false
      }
    ],
    "output": "Likely season for each keyword, labelled as general knowledge and not live data; what to compare in Google Trends; a plan by month; ad text for the peak.",
    "variations": 1
  },
  {
    "slug": "keyword-grouping-tool",
    "name": "Keyword Grouping Tool",
    "badge": "Google Ads",
    "badgeColor": "#4285F4",
    "description": "Sorts keywords into tight ad groups.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcc1"
      },
      {
        "id": "group",
        "name": "Group",
        "icon": "\ud83d\uddc2\ufe0f"
      },
      {
        "id": "review",
        "name": "Review",
        "icon": "\ud83d\udc41\ufe0f"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "3-10 Keywords Per Group",
        "desc": "Keep ad groups tight for maximum ad relevance."
      },
      {
        "title": "Group by Intent",
        "desc": "Separate research, comparison, and purchase-intent keywords."
      },
      {
        "title": "Use N-Gram Analysis",
        "desc": "Group by shared root words for natural ad group themes."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Keywords to Group",
        "type": "textarea",
        "placeholder": "Paste your keyword list (one per line)...",
        "required": true
      },
      {
        "name": "strategy",
        "label": "Grouping Strategy",
        "type": "select",
        "options": [
          "SKAG (Single Keyword Ad Groups)",
          "STAG (Single Theme Ad Groups)",
          "Intent-Based Groups",
          "Auto-Group by Similarity"
        ],
        "required": true
      },
      {
        "name": "maxPerGroup",
        "label": "Max Keywords Per Group",
        "type": "number",
        "placeholder": "10",
        "required": false
      }
    ],
    "output": "A table of ad group and keywords where every keyword appears once; a headline per group up to 30 characters; negatives between groups.",
    "variations": 1
  },
  {
    "slug": "keyword-intent-analyzer",
    "name": "Keyword Intent Analyzer",
    "badge": "Google Ads",
    "badgeColor": "#4285F4",
    "description": "Shows what each searcher wants and what to show them.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "classify",
        "name": "Classify",
        "icon": "\ud83c\udff7\ufe0f"
      },
      {
        "id": "align",
        "name": "Align",
        "icon": "\ud83d\udd17"
      },
      {
        "id": "prioritize",
        "name": "Prioritize",
        "icon": "\ud83d\udcca"
      }
    ],
    "tips": [
      {
        "title": "Focus on Transactional",
        "desc": "Keywords with buy/get/order intent convert best."
      },
      {
        "title": "Don't Ignore Informational",
        "desc": "Top-of-funnel keywords build brand awareness cheaply."
      },
      {
        "title": "Match Landing Pages",
        "desc": "Informational intent = blog; transactional intent = product page."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Keywords to Classify",
        "type": "textarea",
        "placeholder": "Paste your keywords (one per line) to classify by intent...",
        "required": true
      },
      {
        "name": "industry",
        "label": "Industry Context",
        "type": "text",
        "placeholder": "e.g. ecommerce shoes, B2B SaaS, local plumbing",
        "required": false
      }
    ],
    "output": "A table of keyword, intent, reason, ad message and page type for every keyword given; which to bid on first.",
    "variations": 1
  },
  {
    "slug": "negative-keywords-tool",
    "name": "Negative Keyword Builder",
    "badge": "Google Ads",
    "badgeColor": "#4285F4",
    "description": "Builds a negative keyword list for your business.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udeab"
      },
      {
        "id": "discover",
        "name": "Discover",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "build",
        "name": "Build List",
        "icon": "\ud83d\udccb"
      },
      {
        "id": "apply",
        "name": "Apply",
        "icon": "\u2705"
      }
    ],
    "tips": [
      {
        "title": "Review Search Terms Weekly",
        "desc": "New irrelevant queries appear constantly\u2014stay on top of them."
      },
      {
        "title": "Use Broad Match Negatives",
        "desc": "Broad match negatives block the widest range of unwanted queries."
      },
      {
        "title": "Create Shared Lists",
        "desc": "Apply account-level negatives to all campaigns at once."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Search Terms or Keywords",
        "type": "textarea",
        "placeholder": "e.g. Paid piano lessons for adults. People also search free, kids, sheet music.",
        "required": true
      },
      {
        "name": "industry",
        "label": "Business Type",
        "type": "text",
        "placeholder": "e.g. premium shoes (to exclude: cheap, free, DIY)",
        "required": true
      },
      {
        "name": "level",
        "label": "Apply To",
        "type": "select",
        "options": [
          "Account Level",
          "Campaign Level",
          "Ad Group Level",
          "Shared List"
        ],
        "required": false
      }
    ],
    "output": "Negatives in themed groups with match type; a copy-ready list; words not to block by mistake; where to apply them.",
    "variations": 1
  },
  {
    "slug": "ppc-budget-tool",
    "name": "PPC Budget Calculator",
    "badge": "Budget",
    "badgeColor": "#34A853",
    "description": "Works out your PPC budget from your target.",
    "heroVideo": "",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83e\uddee"
      },
      {
        "id": "calculate",
        "name": "Calculate",
        "icon": "\ud83d\udcb0"
      },
      {
        "id": "scenarios",
        "name": "Scenarios",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "forecast",
        "name": "Forecast",
        "icon": "\ud83d\udcc8"
      }
    ],
    "tips": [
      {
        "title": "Start with Goals",
        "desc": "Define how many conversions you need per month."
      },
      {
        "title": "Factor in CPA",
        "desc": "Budget = Target Conversions x Average CPA. Simple but effective."
      },
      {
        "title": "Add 20% Buffer",
        "desc": "Account for CPC fluctuations with a safety margin."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Budget Requirements",
        "type": "textarea",
        "placeholder": "e.g. 30 bookings a month, CPA about $25, a booking is worth $90.",
        "required": true
      },
      {
        "name": "targetConversions",
        "label": "Monthly Conversion Target",
        "type": "number",
        "placeholder": "100",
        "required": true
      },
      {
        "name": "targetCpa",
        "label": "Target CPA ($)",
        "type": "number",
        "placeholder": "25",
        "required": false
      },
      {
        "name": "industry",
        "label": "Industry",
        "type": "select",
        "options": [
          "Ecommerce",
          "SaaS/Software",
          "Legal",
          "Healthcare",
          "Real Estate",
          "Education",
          "Finance",
          "Travel",
          "Other"
        ],
        "required": false
      }
    ],
    "output": "Monthly and daily budget with the sum; careful, expected and bold case in a table; return at each; what to do with a smaller budget.",
    "variations": 1
  },
  {
    "slug": "ad-copy-insights",
    "name": "Ad Copy Insights",
    "badge": "Facebook/Meta",
    "badgeColor": "info",
    "description": "Finds which messages work in your Facebook ads.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Test messaging angles",
        "desc": "Compare emotional vs. rational copy approaches to find what resonates with your audience segments."
      },
      {
        "title": "Track CTA performance",
        "desc": "Monitor which calls-to-action generate the highest click-through and conversion rates."
      },
      {
        "title": "A/B test headlines",
        "desc": "Run multiple headline variations simultaneously to identify top performers faster."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Ads and results",
        "type": "textarea",
        "placeholder": "Paste each ad text with CTR, CPA or sales.",
        "required": true
      },
      {
        "name": "dateRange",
        "label": "Date Range",
        "type": "select",
        "options": [
          "Last 7 days",
          "Last 14 days",
          "Last 30 days",
          "Last 90 days"
        ]
      },
      {
        "name": "metric",
        "label": "Primary Metric",
        "type": "select",
        "options": [
          "CTR",
          "CPA",
          "ROAS",
          "Conversion Rate",
          "Engagement Rate"
        ]
      }
    ],
    "output": "A table of message angle, ads, result and lesson; words in the winners; what to stop saying; two new ads built on the best angle.",
    "variations": 1
  },
  {
    "slug": "meta-ad-cost-calculator",
    "name": "Meta Ad Cost Calculator",
    "badge": "Facebook/Meta",
    "badgeColor": "info",
    "description": "Estimates what your Meta ads may cost.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Set realistic budgets",
        "desc": "Use industry benchmarks as starting points, then adjust based on your historical performance data."
      },
      {
        "title": "Factor in seasonality",
        "desc": "Ad costs spike during Q4, Black Friday, and major shopping events \u2014 plan accordingly."
      },
      {
        "title": "Test small first",
        "desc": "Start with a smaller daily budget to gather data before scaling up your spend."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Campaign Objective",
        "type": "select",
        "options": [
          "Conversions",
          "Traffic",
          "Lead Generation",
          "Brand Awareness",
          "App Installs",
          "Video Views"
        ],
        "required": true
      },
      {
        "name": "dailyBudget",
        "label": "Daily Budget ($)",
        "type": "number",
        "placeholder": "50"
      },
      {
        "name": "industry",
        "label": "Industry",
        "type": "select",
        "options": [
          "E-commerce",
          "SaaS",
          "Finance",
          "Healthcare",
          "Education",
          "Real Estate",
          "Travel",
          "Food & Beverage"
        ]
      },
      {
        "name": "targetLocation",
        "label": "Target Location",
        "type": "text",
        "placeholder": "e.g., United States, UK, India"
      }
    ],
    "output": "Estimate in a table for low, middle and high CPM and CTR with clicks, cost per click and monthly spend; every assumption written out; what makes it cheaper. Label as an estimate, not live prices.",
    "variations": 1
  },
  {
    "slug": "meta-ad-launcher",
    "name": "Meta Ad Launcher",
    "badge": "Facebook/Meta",
    "badgeColor": "info",
    "description": "Writes a batch of Meta ads ready to paste.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Combine winners",
        "desc": "Merge your best visuals with top-performing copy to create new high-potential ad variations."
      },
      {
        "title": "Use post-to-ad",
        "desc": "Convert organic posts that already have social proof into paid advertisements for better performance."
      },
      {
        "title": "Pre-set ad clusters",
        "desc": "Save templated ad combinations for different audiences to reduce future setup time."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Ad Creative Description",
        "type": "textarea",
        "placeholder": "e.g. Teeth whitening kit, $39, 10 minutes a day, people who drink coffee.",
        "required": true
      },
      {
        "name": "adFormat",
        "label": "Ad Format",
        "type": "select",
        "options": [
          "Single Image",
          "Carousel",
          "Collection"
        ]
      },
      {
        "name": "objective",
        "label": "Campaign Objective",
        "type": "select",
        "options": [
          "Conversions",
          "Traffic",
          "Engagement",
          "Lead Generation",
          "Sales"
        ]
      },
      {
        "name": "variations",
        "label": "Number of Variations",
        "type": "select",
        "options": [
          "5",
          "10",
          "20",
          "50"
        ]
      }
    ],
    "output": "The number of ads asked, each with name, primary text, headline up to 40 characters, description up to 30, button and visual; launch steps.",
    "variations": 1,
    "picture": true
  },
  {
    "slug": "ad-set-storyline",
    "name": "Ad Set Storyline",
    "badge": "Facebook/Meta",
    "badgeColor": "info",
    "description": "Explains what changed your results, from your change history.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Monitor team changes",
        "desc": "See which team members made changes, when they occurred, and how they affected performance."
      },
      {
        "title": "Audit automations",
        "desc": "Review all actions triggered by automation rules to identify which ones need adjustment."
      },
      {
        "title": "Use color coding",
        "desc": "Green highlights strong metrics, red flags underperforming figures for rapid issue identification."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Changes and results by date",
        "type": "textarea",
        "placeholder": "e.g. 3 May budget $20 to $50. 5 May CPA $18 to $34. 8 May new image.",
        "required": true
      },
      {
        "name": "accountType",
        "label": "Account Type",
        "type": "select",
        "options": [
          "E-commerce",
          "Lead Generation",
          "App Installs"
        ]
      },
      {
        "name": "timeframe",
        "label": "Analysis Timeframe",
        "type": "select",
        "options": [
          "Last 7 days",
          "Last 14 days",
          "Last 30 days",
          "Last 60 days"
        ]
      }
    ],
    "output": "A timeline table of date, change, result after it and likely link; what probably caused the turn; what to undo or repeat; how to log changes.",
    "variations": 1
  },
  {
    "slug": "meta-ads-manager-2",
    "name": "Ads Manager 2.0",
    "badge": "Facebook/Meta",
    "badgeColor": "info",
    "description": "Reviews your Meta ads and sets the week's tasks.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Bulk edit assets",
        "desc": "Apply percentage-based budget changes across multiple ad sets simultaneously with one click."
      },
      {
        "title": "Track ROAS trends",
        "desc": "Use real-time graphs to spot performance changes instead of relying on historical averages."
      },
      {
        "title": "Monitor all changes",
        "desc": "Track modifications by automation and team members while seeing immediate performance impacts."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Results by campaign or ad set",
        "type": "text",
        "placeholder": "e.g. Set 1: $210, ROAS 3.1. Set 2: $190, ROAS 0.9. Set 3: $60, ROAS 4.",
        "required": true
      },
      {
        "name": "viewType",
        "label": "Dashboard View",
        "type": "select",
        "options": [
          "Campaign Level",
          "Ad Set Level",
          "Ad Level",
          "All Assets"
        ]
      },
      {
        "name": "primaryMetric",
        "label": "Primary KPI",
        "type": "select",
        "options": [
          "ROAS",
          "CPA",
          "CTR",
          "CPM",
          "Conversion Rate"
        ]
      }
    ],
    "output": "A table of ad set, result and decision; budget changes that keep the total; new ad to make; tasks by day.",
    "variations": 1
  },
  {
    "slug": "meta-ai-copywriter",
    "name": "Meta AI Copywriter",
    "badge": "Facebook/Meta",
    "badgeColor": "info",
    "description": "Writes Facebook and Instagram ad copy.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Spy on competitors",
        "desc": "Analyze winning ads in your industry, then use AI to create even better copy variations."
      },
      {
        "title": "Match format to copy",
        "desc": "Stories need short punchy text, while Feed ads can handle longer persuasive copy."
      },
      {
        "title": "Test CTA variations",
        "desc": "Generate multiple CTA options \u2014 Shop Now, Learn More, Get Started \u2014 to find the highest converter."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Product/Service Description",
        "type": "textarea",
        "placeholder": "e.g. Noise-cancelling headphones, $89, 40-hour battery, commuters.",
        "required": true
      },
      {
        "name": "tone",
        "label": "Tone of Voice",
        "type": "select",
        "options": [
          "Professional",
          "Casual",
          "Urgent",
          "Playful",
          "Inspirational",
          "Direct"
        ]
      },
      {
        "name": "adFormat",
        "label": "Ad Format",
        "type": "select",
        "options": [
          "Feed Ad",
          "Carousel",
          "Collection"
        ]
      },
      {
        "name": "outputCount",
        "label": "Number of Variations",
        "type": "select",
        "options": [
          "3",
          "5",
          "10"
        ]
      }
    ],
    "output": "One ad: primary text with the main point in the first 125 characters, headline up to 40, description up to 30 and button. Each variation uses a different angle.",
    "variations": 3,
    "picture": true
  },
  {
    "slug": "meta-ai-marketer",
    "name": "Meta AI Marketer",
    "badge": "Facebook/Meta",
    "badgeColor": "info",
    "description": "Acts as your Meta ads adviser.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Let AI audit daily",
        "desc": "The AI continuously monitors your account to catch optimization opportunities human eyes miss."
      },
      {
        "title": "One-click launch",
        "desc": "AI prepares ads, audiences, and campaign elements \u2014 you just review and click launch."
      },
      {
        "title": "Scale safely",
        "desc": "AI identifies growth opportunities while protecting your budget from inefficient spending."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Business, goal and results",
        "type": "textarea",
        "placeholder": "e.g. Online tutor, $600 a month, 12 leads, 2 became clients at $240.",
        "required": true
      },
      {
        "name": "goal",
        "label": "Primary Goal",
        "type": "select",
        "options": [
          "Increase ROAS",
          "Lower CPA",
          "Scale Spend",
          "Improve CTR",
          "Reduce Waste"
        ]
      },
      {
        "name": "monthlyBudget",
        "label": "Monthly Ad Budget ($)",
        "type": "number",
        "placeholder": "5000"
      }
    ],
    "output": "What is going on; cost per client worked out; the main problem; plan for the next 14 days; one ad ready to run.",
    "variations": 1
  },
  {
    "slug": "meta-audience-launcher",
    "name": "Meta Audience Launcher",
    "badge": "Facebook/Meta",
    "badgeColor": "info",
    "description": "Gives ready audiences for each funnel stage.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Use AI Audiences",
        "desc": "27 pre-built audiences based on eRFM model (Recency, Frequency, Monetary) deliver proven results."
      },
      {
        "title": "Create Super Lookalikes",
        "desc": "Blend multiple high-converting lookalike audiences into one super-audience for broader reach."
      },
      {
        "title": "Schedule launches",
        "desc": "Set audience launches during peak conversion windows for maximum impact."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Business Description",
        "type": "textarea",
        "placeholder": "e.g. Camping gear, families, US.",
        "required": true
      },
      {
        "name": "funnelStage",
        "label": "Funnel Stage",
        "type": "select",
        "options": [
          "Top of Funnel (Prospecting)",
          "Middle of Funnel (Retargeting)",
          "Bottom of Funnel (Retention)",
          "Full Funnel"
        ]
      },
      {
        "name": "audienceSize",
        "label": "Audience Size Preference",
        "type": "select",
        "options": [
          "Narrow (High Intent)",
          "Medium (Balanced)",
          "Broad (Maximum Reach)"
        ]
      }
    ],
    "output": "A table of stage, audience setup, exclusion, size to aim for and message; which to start with on a small budget. Interest names must be searched in Ads Manager.",
    "variations": 1
  },
  {
    "slug": "meta-audience-studio",
    "name": "Meta Audience Studio",
    "badge": "Facebook/Meta",
    "badgeColor": "info",
    "description": "Judges your audiences and suggests the next ones.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Discover hidden interests",
        "desc": "AI analyzes your account to rank interests by profitability and predict your next best targeting option."
      },
      {
        "title": "Use audience builder",
        "desc": "Drag-and-drop interface lets you intersect and exclude audiences for laser-focused targeting."
      },
      {
        "title": "Launch directly",
        "desc": "Deploy audiences immediately or save them as presets for rapid campaign launches."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Niche and audience results",
        "type": "textarea",
        "placeholder": "e.g. Interest \"Yoga\": $100, 8 sales. Lookalike 1%: $100, 12 sales.",
        "required": true
      },
      {
        "name": "analysisType",
        "label": "Analysis Type",
        "type": "select",
        "options": [
          "Interest Discovery",
          "Audience Overlap Check",
          "Profitability Ranking",
          "Full Account Audit"
        ]
      },
      {
        "name": "lookbackPeriod",
        "label": "Data Lookback Period",
        "type": "select",
        "options": [
          "Last 30 days",
          "Last 60 days",
          "Last 90 days",
          "Last 180 days"
        ]
      }
    ],
    "output": "A ranked table with CPA; what the best share; three audiences to test next with the reason; what to exclude.",
    "variations": 1
  },
  {
    "slug": "meta-automated-reporting",
    "name": "Meta Automated Reporting",
    "badge": "Facebook/Meta",
    "badgeColor": "info",
    "description": "Writes your Meta ads report from the numbers.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Schedule smartly",
        "desc": "Send weekly reports on Mondays for client reviews, and monthly summaries on the 1st for billing cycles."
      },
      {
        "title": "Pick right KPIs",
        "desc": "Choose ROAS, CPA, and CTR as primary metrics \u2014 clients care about business impact, not vanity stats."
      },
      {
        "title": "White-label everything",
        "desc": "Add your agency logo and name to reports for professional client-facing deliverables."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Results for the report",
        "type": "textarea",
        "placeholder": "e.g. June: spend $1,000, reach 40k, 60 sales. May: $900, 35k, 45 sales.",
        "required": true
      },
      {
        "name": "frequency",
        "label": "Report Frequency",
        "type": "select",
        "options": [
          "Daily",
          "Weekly",
          "Bi-Weekly",
          "Monthly"
        ]
      },
      {
        "name": "metrics",
        "label": "Key Metrics to Include",
        "type": "select",
        "options": [
          "ROAS + CPA + CTR",
          "Revenue + Spend + Profit",
          "Impressions + Clicks + Conversions",
          "Full Report (All Metrics)"
        ]
      }
    ],
    "output": "Summary; a table with change; best ad and why if given; problems; next steps. Say that reports are not sent automatically.",
    "variations": 1
  },
  {
    "slug": "meta-automation-tactics",
    "name": "Meta Automation Tactics",
    "badge": "Facebook/Meta",
    "badgeColor": "info",
    "description": "Writes rules to scale winners and stop losers.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Start with proven tactics",
        "desc": "Use pre-built rules from top media buyers \u2014 no need to create automation logic from scratch."
      },
      {
        "title": "Real-time execution",
        "desc": "Unlike competitors with 15-30 min delays, these tactics trigger instantly on performance changes."
      },
      {
        "title": "Combine human + AI",
        "desc": "Set the strategy parameters, then let algorithms handle the repetitive optimization work."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Campaign, targets and results",
        "type": "textarea",
        "placeholder": "e.g. Target CPA $25. Winner at $15, loser at $60 after $80 spend.",
        "required": true
      },
      {
        "name": "tactic",
        "label": "Automation Tactic",
        "type": "select",
        "options": [
          "Scale Winners",
          "Kill Underperformers",
          "Budget Reallocation",
          "Ad Rotation",
          "All Tactics"
        ]
      },
      {
        "name": "riskLevel",
        "label": "Risk Tolerance",
        "type": "select",
        "options": [
          "Conservative",
          "Moderate",
          "Aggressive"
        ]
      }
    ],
    "output": "A table of four rules with condition, action, limit and period, using the targets given; worked example; how to enter them in Ads Manager; safety stop.",
    "variations": 1
  },
  {
    "slug": "meta-autonomous-budget-optimizer",
    "name": "Meta Autonomous Budget Optimizer",
    "badge": "Facebook/Meta",
    "badgeColor": "info",
    "description": "Decides daily budget moves from your results.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Set guardrails",
        "desc": "Define minimum and maximum budget limits per ad set so AI optimizes within your comfort zone."
      },
      {
        "title": "Trust the data",
        "desc": "AI needs 3-7 days of data before making confident budget shifts \u2014 don't override too early."
      },
      {
        "title": "Review weekly",
        "desc": "Check budget allocation reports weekly to understand AI decision patterns and adjust limits if needed."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Results by campaign",
        "type": "textarea",
        "placeholder": "e.g. A $40 a day CPA $12, B $40 a day CPA $35, C $20 a day CPA $18.",
        "required": true
      },
      {
        "name": "totalBudget",
        "label": "Total Daily Budget ($)",
        "type": "number",
        "placeholder": "500"
      },
      {
        "name": "optimizeFor",
        "label": "Optimize For",
        "type": "select",
        "options": [
          "Maximum ROAS",
          "Lowest CPA",
          "Maximum Conversions",
          "Maximum Revenue"
        ]
      }
    ],
    "output": "A table of campaign, now, tomorrow and reason that keeps the total; moves for the next days; the rule in one line so you can repeat it.",
    "variations": 1
  },
  {
    "slug": "meta-conversions-api",
    "name": "Meta Conversions API Setup",
    "badge": "Facebook/Meta",
    "badgeColor": "info",
    "description": "Explains how to set up the Conversions API on your site.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Pair with Pixel",
        "desc": "Run both browser Pixel and server-side CAPI together for maximum event coverage and deduplication."
      },
      {
        "title": "Track key events",
        "desc": "Prioritize Purchase, AddToCart, InitiateCheckout, and Lead events for the highest optimization impact."
      },
      {
        "title": "Monitor event match quality",
        "desc": "Aim for an Event Match Quality score of 6+ in Events Manager for best attribution accuracy."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Website platform and events",
        "type": "textarea",
        "placeholder": "e.g. WooCommerce, want Purchase and Lead.",
        "required": true
      },
      {
        "name": "platform",
        "label": "Website Platform",
        "type": "select",
        "options": [
          "Shopify",
          "WooCommerce",
          "WordPress",
          "Custom/Other",
          "Magento",
          "BigCommerce"
        ]
      },
      {
        "name": "events",
        "label": "Events to Track",
        "type": "select",
        "options": [
          "All Standard Events",
          "Purchase + AddToCart + Lead",
          "Custom Events Only",
          "Full E-commerce Funnel"
        ]
      }
    ],
    "output": "The easiest route for the platform; steps; a table of events and data to send; removing duplicates with event ID; testing; privacy and consent note.",
    "variations": 1
  },
  {
    "slug": "meta-creative-insights",
    "name": "Meta Creative Insights",
    "badge": "Facebook/Meta",
    "badgeColor": "info",
    "description": "Shows which creatives earn and what to make next.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Watch for fatigue",
        "desc": "Monitor creative performance trends over time \u2014 declining CTR signals it's time to refresh."
      },
      {
        "title": "Use AI visual tags",
        "desc": "AI automatically labels creative elements (people, colors, objects) so you can correlate visuals with performance."
      },
      {
        "title": "Segment by audience",
        "desc": "Discover which creatives perform best with specific audience segments for targeted scaling."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Creatives and results",
        "type": "textarea",
        "placeholder": "Describe each ad with spend, sales and how long it has run.",
        "required": true
      },
      {
        "name": "analysisScope",
        "label": "Analysis Scope",
        "type": "select",
        "options": [
          "All Creatives",
          "Top Performers Only",
          "Underperformers",
          "Fatigued Creatives"
        ]
      },
      {
        "name": "format",
        "label": "Creative Format",
        "type": "select",
        "options": [
          "All Formats",
          "Images Only",
          "Videos Only",
          "Carousels Only",
          "Stories/Reels"
        ]
      }
    ],
    "output": "A table of creative, result, strength and wear; patterns; brief for the next two creatives; which ad to rest.",
    "variations": 1
  },
  {
    "slug": "meta-custom-audiences",
    "name": "Meta Custom Audiences Builder",
    "badge": "Facebook/Meta",
    "badgeColor": "info",
    "description": "Shows how to build the audience you chose and use it.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Layer audiences",
        "desc": "Combine website visitors + email lists + engagement data for ultra-precise retargeting segments."
      },
      {
        "title": "Exclude purchasers",
        "desc": "Always exclude recent buyers from prospecting campaigns to avoid wasting budget on converted users."
      },
      {
        "title": "Use time windows",
        "desc": "Create audiences based on recency \u2014 7-day visitors convert better than 180-day visitors."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Audience Source",
        "type": "select",
        "options": [
          "Website Visitors",
          "Customer List (Email/Phone)",
          "App Activity",
          "Video Viewers",
          "Page/Profile Engagement",
          "Lead Form Openers"
        ],
        "required": true
      },
      {
        "name": "timeWindow",
        "label": "Time Window",
        "type": "select",
        "options": [
          "Last 7 days",
          "Last 14 days",
          "Last 30 days",
          "Last 60 days",
          "Last 90 days",
          "Last 180 days"
        ]
      },
      {
        "name": "audienceName",
        "label": "Audience Name",
        "type": "text",
        "placeholder": "e.g., Website Visitors - Last 30 Days"
      }
    ],
    "output": "Setup steps in Ads Manager; a table of two or three time windows with message and exclusion; an ad for the best one; consent note for customer lists.",
    "variations": 1
  },
  {
    "slug": "meta-custom-automation",
    "name": "Meta Custom Automation",
    "badge": "Facebook/Meta",
    "badgeColor": "info",
    "description": "Writes the automation you describe as exact rules.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Start simple",
        "desc": "Begin with one rule (pause ads below ROAS threshold) before building complex multi-condition workflows."
      },
      {
        "title": "Use 300+ metrics",
        "desc": "Combine any metrics \u2014 ROAS + frequency + CPM \u2014 to create rules unique to your business model."
      },
      {
        "title": "Schedule for real-time",
        "desc": "Set automations to trigger based on live performance data for fastest response to changes."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "What to Automate",
        "type": "textarea",
        "placeholder": "e.g. Pause ads with CPA over $50. Raise budget if ROAS is over 3.",
        "required": true
      },
      {
        "name": "triggerType",
        "label": "Trigger Condition",
        "type": "select",
        "options": [
          "Performance Threshold",
          "Schedule-Based",
          "Budget Limit",
          "Frequency Cap",
          "Custom Combination"
        ]
      },
      {
        "name": "action",
        "label": "Automation Action",
        "type": "select",
        "options": [
          "Pause Ad/Ad Set",
          "Increase Budget",
          "Decrease Budget",
          "Change Bid",
          "Send Alert",
          "Multiple Actions"
        ]
      }
    ],
    "output": "A table of rule, condition, period, action and limit; order if rules clash; a test on one campaign; a message text for the alert.",
    "variations": 1
  },
  {
    "slug": "meta-full-automation-suite",
    "name": "Meta Full Automation Suite",
    "badge": "Facebook/Meta",
    "badgeColor": "info",
    "description": "Plans which parts of your Meta ads to automate.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Enable all modules",
        "desc": "Activate bidding, audience, creative, and budget automation together for maximum hands-free optimization."
      },
      {
        "title": "Set clear KPIs",
        "desc": "Define your target ROAS, CPA, or CPL upfront so the automation has clear goals to optimize toward."
      },
      {
        "title": "Monitor weekly",
        "desc": "Review automation performance reports weekly and adjust parameters based on business changes."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "How you run ads today",
        "type": "text",
        "placeholder": "e.g. 6 campaigns, I change bids daily and make 2 ads a week.",
        "required": true
      },
      {
        "name": "automationLevel",
        "label": "Automation Level",
        "type": "select",
        "options": [
          "Conservative (Alerts Only)",
          "Moderate (Suggest + Apply)",
          "Aggressive (Full Autopilot)"
        ]
      },
      {
        "name": "primaryKPI",
        "label": "Primary KPI",
        "type": "select",
        "options": [
          "ROAS",
          "CPA",
          "Revenue",
          "Conversions",
          "Profit"
        ]
      }
    ],
    "output": "A table of job, Meta feature or rule to use, risk and what stays manual; order to switch on; first rule in detail.",
    "variations": 1
  },
  {
    "slug": "meta-ads-dashboard",
    "name": "Meta Ads Dashboard",
    "badge": "Facebook/Meta",
    "badgeColor": "info",
    "description": "Joins your ad, shop and email numbers in one view.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Connect all channels",
        "desc": "Link Meta, Google, Shopify, and email platforms for a unified view of your marketing performance."
      },
      {
        "title": "Use live dashboards",
        "desc": "Real-time data means you see performance as it happens, not hours or days later."
      },
      {
        "title": "Automate client reports",
        "desc": "Schedule branded reports across unlimited accounts at the same price tier for agency scaling."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Numbers by channel",
        "type": "textarea",
        "placeholder": "e.g. Meta $800, 30 sales. Google $500, 22. Email $40, 15. Shop total 70.",
        "required": true
      },
      {
        "name": "channels",
        "label": "Connected Channels",
        "type": "select",
        "options": [
          "Meta Ads Only",
          "Meta + Google Ads",
          "Meta + Google + Shopify",
          "All Channels (Meta, Google, TikTok, Shopify, Klaviyo)"
        ]
      },
      {
        "name": "reportType",
        "label": "Dashboard Type",
        "type": "select",
        "options": [
          "Performance Overview",
          "Channel Comparison",
          "Revenue Attribution",
          "Agency Multi-Client"
        ]
      }
    ],
    "output": "One table with cost per sale and share of sales; gaps between platform and shop numbers; best next dollar; weekly view to keep.",
    "variations": 1
  },
  {
    "slug": "meta-target-audience-finder",
    "name": "Meta Target Audience Finder",
    "badge": "Facebook/Meta",
    "badgeColor": "info",
    "description": "Finds new people to show your ads to.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Try predictive audiences",
        "desc": "AI uses supervised learning to analyze your performance and predict which audiences will convert next."
      },
      {
        "title": "Test Super Lookalikes",
        "desc": "Blend multiple profitable lookalike audiences into one super-audience with percentages up to 20%."
      },
      {
        "title": "Cover full funnel",
        "desc": "Set up acquisition, retargeting, and retention audiences together for complete funnel coverage."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Business or Product Description",
        "type": "textarea",
        "placeholder": "e.g. Left-handed kitchen tools, past buyers are 30-50, love cooking.",
        "required": true
      },
      {
        "name": "funnelStage",
        "label": "Funnel Stage Focus",
        "type": "select",
        "options": [
          "Prospecting (New Customers)",
          "Retargeting (Website Visitors)",
          "Retention (Existing Customers)",
          "Full Funnel"
        ]
      },
      {
        "name": "budget",
        "label": "Monthly Ad Budget",
        "type": "select",
        "options": [
          "Under $1,000",
          "$1,000 - $5,000",
          "$5,000 - $20,000",
          "$20,000 - $100,000",
          "$100,000+"
        ]
      }
    ],
    "output": "Five audience ideas in a table with who, why, how to target and first message; the cheapest one to test first; how to judge it.",
    "variations": 1
  },
  {
    "slug": "meta-hidden-insights",
    "name": "Meta Hidden Insights",
    "badge": "Facebook/Meta",
    "badgeColor": "info",
    "description": "Looks for blind spots in your ad breakdowns.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Check unknown segments",
        "desc": "Find hidden demographic segments driving conversions that you didn't intentionally target."
      },
      {
        "title": "Audit placements",
        "desc": "Discover which placements (Feed, Stories, Reels, Audience Network) deliver the best ROI."
      },
      {
        "title": "Review weekly",
        "desc": "New insights emerge as your campaigns accumulate data \u2014 check regularly for fresh opportunities."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Breakdown by age, place or device",
        "type": "text",
        "placeholder": "e.g. Women 45-54: $60, 9 sales. Women 25-34: $300, 11 sales.",
        "required": true
      },
      {
        "name": "insightType",
        "label": "Insight Category",
        "type": "select",
        "options": [
          "Audience Segments",
          "Placement Performance",
          "Creative Analysis",
          "Budget Efficiency",
          "Full Account Audit"
        ]
      },
      {
        "name": "dateRange",
        "label": "Date Range",
        "type": "select",
        "options": [
          "Last 7 days",
          "Last 14 days",
          "Last 30 days",
          "Last 90 days"
        ]
      }
    ],
    "output": "A table of segment, share of spend, share of sales and verdict; two hidden chances; one hidden waste; how to test them without drawing conclusions from tiny numbers.",
    "variations": 1
  },
  {
    "slug": "meta-cloud-tracking",
    "name": "Meta Cloud Tracking",
    "badge": "Facebook/Meta",
    "badgeColor": "info",
    "description": "Plans server-side tracking for your shop.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "No coding required",
        "desc": "Cloud tracking installs in 1-2 days with zero technical setup on your end."
      },
      {
        "title": "Works alongside Pixel",
        "desc": "Runs seamlessly with your existing Facebook Pixel for dual reporting in both MCT Dashboard and Ads Manager."
      },
      {
        "title": "Recover lost data",
        "desc": "Most advertisers see ~20% more conversion data after enabling server-side tracking."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Website URL",
        "type": "text",
        "placeholder": "Enter your website URL (e.g., yourstore.com)",
        "required": true
      },
      {
        "name": "platform",
        "label": "E-commerce Platform",
        "type": "select",
        "options": [
          "Shopify",
          "WooCommerce",
          "Magento",
          "BigCommerce",
          "Custom/Other"
        ]
      },
      {
        "name": "pixelId",
        "label": "What You Track Now",
        "type": "text",
        "placeholder": "e.g. Pixel with Purchase event, sales look too low"
      }
    ],
    "output": "What you need and why; route for the platform chosen; steps; events table; how to compare before and after; costs and consent to check.",
    "variations": 1
  },
  {
    "slug": "meta-smart-filter",
    "name": "Meta Smart Filter",
    "badge": "Facebook/Meta",
    "badgeColor": "info",
    "description": "Tells you which filters find problems in Ads Manager.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Save filter presets",
        "desc": "Create saved filters for common views \u2014 like 'High ROAS ads' or 'Fatigued creatives' \u2014 for instant access."
      },
      {
        "title": "Combine conditions",
        "desc": "Stack multiple filters (ROAS > 3x AND Spend > $100 AND Frequency < 3) for precise data slicing."
      },
      {
        "title": "Filter by funnel stage",
        "desc": "Separate prospecting, retargeting, and retention performance to optimize each stage independently."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "What you want to find",
        "type": "text",
        "placeholder": "e.g. Ads that spend a lot and sell nothing in the last 14 days.",
        "required": true
      },
      {
        "name": "filterType",
        "label": "Filter Category",
        "type": "select",
        "options": [
          "Performance Metrics",
          "Funnel Stage",
          "Ad Format",
          "Audience Type",
          "Custom Combination"
        ]
      },
      {
        "name": "threshold",
        "label": "Performance Threshold",
        "type": "select",
        "options": [
          "Top 10% Performers",
          "Above Average",
          "Below Average",
          "Bottom 10% (Losers)"
        ]
      }
    ],
    "output": "A table of filter name, conditions and what to do with the result; steps to save it; if numbers were pasted, the rows that match.",
    "variations": 1
  },
  {
    "slug": "meta-white-label",
    "name": "Meta White Label",
    "badge": "Facebook/Meta",
    "badgeColor": "info",
    "description": "Writes client reports in your agency's name.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Brand everything",
        "desc": "Ensure campaigns, reports, and dashboards all carry your agency name and logo for consistency."
      },
      {
        "title": "Automate client reports",
        "desc": "Schedule branded PDFs with funnel breakdowns and KPIs to send to clients automatically."
      },
      {
        "title": "Add team members",
        "desc": "Grant teammates access to white-label reports for coordinated client communication."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Agency, client and results",
        "type": "text",
        "placeholder": "e.g. Agency Northlight, client Bean & Co, May: $700 spend, 52 orders.",
        "required": true
      },
      {
        "name": "clientAccount",
        "label": "Client Name",
        "type": "text",
        "placeholder": "e.g. Bean & Co"
      },
      {
        "name": "reportSchedule",
        "label": "Report Schedule",
        "type": "select",
        "options": [
          "Weekly (Monday)",
          "Bi-Weekly",
          "Monthly (1st)",
          "Custom Schedule"
        ]
      }
    ],
    "output": "Report with agency and client name, summary, results table, work done, next month and contact line; how to put it in your own design.",
    "variations": 1
  },
  {
    "slug": "instagram-bio-optimizer",
    "name": "Instagram Bio Optimizer",
    "badge": "Instagram",
    "badgeColor": "secondary",
    "description": "Writes an Instagram bio that says why to follow.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Front-load keywords",
        "desc": "Put your main keyword (e.g., 'Fitness Coach') at the start of your name field \u2014 it's searchable and ranks in Instagram search."
      },
      {
        "title": "Clear CTA",
        "desc": "End with a specific action: 'DM for pricing', 'Shop below', 'Free guide in link' \u2014 tell visitors exactly what to do."
      },
      {
        "title": "Use line breaks",
        "desc": "Structure your bio with line breaks for easy scanning \u2014 Name | What you do | Who you help | CTA."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Business Description",
        "type": "textarea",
        "placeholder": "e.g. Vegan bakery in Oslo, ships nationwide, for birthdays.",
        "required": true
      },
      {
        "name": "style",
        "label": "Bio Style",
        "type": "select",
        "options": [
          "Professional",
          "Creative & Fun",
          "Minimalist",
          "Bold & Direct",
          "Storytelling"
        ]
      },
      {
        "name": "includeEmoji",
        "label": "Include Emojis?",
        "type": "select",
        "options": [
          "Yes - Relevant emojis",
          "Minimal - 1-2 emojis",
          "No emojis"
        ]
      }
    ],
    "output": "One bio up to 150 characters with who it is for, what you offer and a call to action; its character count; a name field idea with a search word.",
    "variations": 3
  },
  {
    "slug": "instagram-hashtag-strategy",
    "name": "Instagram Hashtag Strategy",
    "badge": "Instagram",
    "badgeColor": "secondary",
    "description": "Builds hashtag groups you can rotate.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Use 20-25 hashtags",
        "desc": "Research shows 20-25 hashtags perform better than using the full 30 \u2014 quality over quantity."
      },
      {
        "title": "Check banned hashtags",
        "desc": "Some innocent-looking hashtags are banned or restricted \u2014 always verify before using."
      },
      {
        "title": "Track what works",
        "desc": "Use Insights to check which hashtags drive the most impressions from hashtag search."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Niche & Content Type",
        "type": "textarea",
        "placeholder": "e.g. Small-space gardening tips, beginners, UK.",
        "required": true
      },
      {
        "name": "groupCount",
        "label": "Hashtag Groups",
        "type": "select",
        "options": [
          "3 rotating groups",
          "5 rotating groups",
          "7 rotating groups"
        ]
      },
      {
        "name": "hashtagsPerGroup",
        "label": "Hashtags Per Group",
        "type": "select",
        "options": [
          "15",
          "20",
          "25",
          "30"
        ]
      }
    ],
    "output": "The number of groups asked, each with broad, niche and specific tags in a copy-ready line and the post type it suits; how to check and replace tags. Say that popularity was not checked.",
    "variations": 1
  },
  {
    "slug": "instagram-competitor-analyzer",
    "name": "Instagram Competitor Analyzer",
    "badge": "Instagram",
    "badgeColor": "secondary",
    "description": "Compares you with Instagram competitors, from what you note.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Track 3-5 competitors",
        "desc": "Monitor direct competitors plus 1-2 aspirational accounts to benchmark against and find content gaps."
      },
      {
        "title": "Study their top posts",
        "desc": "Sort competitor posts by engagement to understand what content resonates with your shared audience."
      },
      {
        "title": "Find posting gaps",
        "desc": "Identify topics and content formats your competitors aren't covering \u2014 these are your opportunities."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "What you see on their profiles",
        "type": "textarea",
        "placeholder": "e.g. @rival: 12k followers, 5 Reels a week, recipes get 400 likes. Us: 2k, photos.",
        "required": true
      },
      {
        "name": "analysisDepth",
        "label": "Analysis Depth",
        "type": "select",
        "options": [
          "Quick Overview",
          "Standard Analysis",
          "Deep Dive (All Metrics)"
        ]
      },
      {
        "name": "timeframe",
        "label": "Timeframe",
        "type": "select",
        "options": [
          "Last 30 days",
          "Last 60 days",
          "Last 90 days",
          "Last 6 months"
        ]
      }
    ],
    "output": "A table of account, content, frequency and what works; gaps; five post ideas they do not do; what not to copy. Say that the profiles were not opened.",
    "variations": 1
  },
  {
    "slug": "instagram-ad-creative-generator",
    "name": "Instagram Ad Creative Generator",
    "badge": "Instagram",
    "badgeColor": "secondary",
    "description": "Creates Instagram ad ideas with full text.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Design for mobile",
        "desc": "97% of Instagram users are on mobile \u2014 always design and preview on a phone screen first."
      },
      {
        "title": "Use UGC style",
        "desc": "User-generated content style ads outperform polished brand ads by 4x on Instagram \u2014 keep it authentic."
      },
      {
        "title": "Test video vs static",
        "desc": "Video ads get 38% more engagement than static images on Instagram \u2014 test both and scale the winner."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Product/Campaign Description",
        "type": "textarea",
        "placeholder": "e.g. Reusable water bottle with time marks, students, $18.",
        "required": true
      },
      {
        "name": "adFormat",
        "label": "Ad Format",
        "type": "select",
        "options": [
          "Feed Image Ad",
          "Carousel Ad",
          "Collection Ad"
        ]
      },
      {
        "name": "style",
        "label": "Creative Style",
        "type": "select",
        "options": [
          "UGC / Authentic",
          "Lifestyle Photography",
          "Product Showcase",
          "Bold Typography",
          "Testimonial",
          "Before/After"
        ]
      }
    ],
    "output": "One creative: format, scene or slides, words on screen, caption, headline and button. Each variation is a different idea.",
    "variations": 3,
    "picture": true
  },
  {
    "slug": "instagram-growth-strategy",
    "name": "Instagram Growth Strategy",
    "badge": "Instagram",
    "badgeColor": "secondary",
    "description": "Plans your next 90 days on Instagram.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Consistency beats virality",
        "desc": "Posting 5-7 times per week consistently grows accounts faster than occasional viral hits."
      },
      {
        "title": "Engage before posting",
        "desc": "Spend 15 minutes engaging with others' content before you post \u2014 it primes the algorithm."
      },
      {
        "title": "Collaborate weekly",
        "desc": "One collaboration per week (Collab posts, Lives, Reel duets) exposes you to new audiences."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Account Description & Current Stats",
        "type": "textarea",
        "placeholder": "e.g. 800 followers, pottery, 2 posts a week, want to sell classes.",
        "required": true
      },
      {
        "name": "currentFollowers",
        "label": "Current Followers",
        "type": "select",
        "options": [
          "0-1K",
          "1K-5K",
          "5K-10K",
          "10K-50K",
          "50K-100K",
          "100K+"
        ]
      },
      {
        "name": "goal",
        "label": "Primary Goal",
        "type": "select",
        "options": [
          "Rapid Follower Growth",
          "Increase Engagement Rate",
          "Monetize Account",
          "Build Email List",
          "Drive Website Traffic"
        ]
      }
    ],
    "output": "Starting point; plan for days 30, 60 and 90 in a table; weekly routine; five post ideas; numbers to check. No promised follower counts.",
    "variations": 1
  },
  {
    "slug": "instagram-carousel-designer",
    "name": "Instagram Carousel Designer",
    "badge": "Instagram",
    "badgeColor": "secondary",
    "description": "Writes a carousel slide by slide.",
    "heroVideo": "",
    "tabs": [
      "overview"
    ],
    "tips": [
      {
        "title": "Strong first slide",
        "desc": "The first slide is your headline \u2014 make it bold, curiosity-driven, and impossible to scroll past."
      },
      {
        "title": "End with a CTA",
        "desc": "Last slide should always have a clear CTA: 'Save for later', 'Share with a friend', 'Follow for more'."
      },
      {
        "title": "Use 7-10 slides",
        "desc": "7-10 slides perform best \u2014 enough to deliver value but not so many that viewers lose interest."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Carousel Topic",
        "type": "textarea",
        "placeholder": "e.g. 5 mistakes when choosing a mattress",
        "required": true
      },
      {
        "name": "slideCount",
        "label": "Number of Slides",
        "type": "select",
        "options": [
          "5 slides",
          "7 slides",
          "10 slides"
        ]
      },
      {
        "name": "style",
        "label": "Design Style",
        "type": "select",
        "options": [
          "Clean & Minimal",
          "Bold & Colorful",
          "Professional",
          "Playful",
          "Dark & Premium"
        ]
      }
    ],
    "output": "A table of slide, headline up to eight words, text up to 25 words and picture; caption; hashtags. First slide is the hook, last one the call to action.",
    "variations": 1,
    "picture": true
  },
  {
    "slug": "ecommerce-kpi-dashboard",
    "name": "Ecommerce KPI Dashboard",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Works out your shop's key numbers and what they say.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "kpis",
        "name": "KPIs",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "alerts",
        "name": "Alerts",
        "icon": "\ud83d\udd14"
      },
      {
        "id": "trends",
        "name": "Trends",
        "icon": "\ud83d\udcc9"
      }
    ],
    "tips": [
      {
        "title": "Connect Your Store",
        "desc": "Link your Shopify, WooCommerce, or BigCommerce store for real-time data."
      },
      {
        "title": "Set Target KPIs",
        "desc": "Define benchmarks so alerts fire when metrics drift."
      },
      {
        "title": "Choose Time Range",
        "desc": "Compare week-over-week or month-over-month for trends."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Your shop numbers",
        "type": "textarea",
        "placeholder": "e.g. 8,000 visits, 120 orders, $5,400 sales, $1,200 ads, 20 repeat buyers.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your store or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Industry Vertical",
        "type": "text",
        "placeholder": "e.g. Fashion, Electronics, Beauty",
        "required": false
      }
    ],
    "output": "A table of conversion rate, average order, ROAS, cost per order and repeat rate with formulas, where the data allows; the weakest one; two fixes.",
    "variations": 1
  },
  {
    "slug": "conversion-rate-optimizer",
    "name": "Conversion Rate Optimizer",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Finds what stops visitors from buying.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "funnel",
        "name": "Funnel",
        "icon": "\ud83d\udd3b"
      },
      {
        "id": "mobile",
        "name": "Mobile",
        "icon": "\ud83d\udcf1"
      },
      {
        "id": "fixes",
        "name": "Fixes",
        "icon": "\ud83d\udd27"
      }
    ],
    "tips": [
      {
        "title": "Share Your URL",
        "desc": "Provide your store URL so the AI can audit your funnel."
      },
      {
        "title": "Current CVR",
        "desc": "Share your current conversion rate for benchmarking."
      },
      {
        "title": "Top Drop-Off",
        "desc": "Mention where most visitors leave if you know."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Page, numbers and complaints",
        "type": "textarea",
        "placeholder": "e.g. 2,000 product views, 60 carts, 15 orders. People ask about delivery.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store URL",
        "type": "text",
        "placeholder": "https://yourstore.com",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Current Conversion Rate",
        "type": "text",
        "placeholder": "e.g. 2.1%",
        "required": false
      }
    ],
    "output": "Rate per step; the biggest drop; likely reasons; five changes with exact text or layout; the first A/B test.",
    "variations": 1
  },
  {
    "slug": "customer-lifetime-value-calculator",
    "name": "Customer Lifetime Value Calculator",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Works out what a customer is worth over time.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "segments",
        "name": "Segments",
        "icon": "\ud83d\udc65"
      },
      {
        "id": "retention",
        "name": "Retention",
        "icon": "\ud83d\udd01"
      },
      {
        "id": "forecast",
        "name": "Forecast",
        "icon": "\ud83d\udd2e"
      }
    ],
    "tips": [
      {
        "title": "Average Order Value",
        "desc": "Share your AOV for accurate CLV calculation."
      },
      {
        "title": "Purchase Frequency",
        "desc": "How often does a typical customer buy per year?"
      },
      {
        "title": "Customer Lifespan",
        "desc": "Estimate how long customers stay active."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Orders and margin",
        "type": "textarea",
        "placeholder": "e.g. Average order $45, 3 orders a year, stay 2 years, margin 35%.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your store or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Average Order Value",
        "type": "text",
        "placeholder": "e.g. $85",
        "required": false
      }
    ],
    "output": "Lifetime value in sales and in profit with formulas; the most you can pay to win a customer; what changes it most; three ways to raise it.",
    "variations": 1
  },
  {
    "slug": "roas-analyzer",
    "name": "ROAS Analyzer",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Compares your return on ad spend by channel.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "channels",
        "name": "Channels",
        "icon": "\ud83d\udce1"
      },
      {
        "id": "budget",
        "name": "Budget",
        "icon": "\ud83d\udcb0"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83c\udfaf"
      }
    ],
    "tips": [
      {
        "title": "List Ad Channels",
        "desc": "Include all platforms you advertise on."
      },
      {
        "title": "Share Spend Data",
        "desc": "Provide monthly ad spend per channel."
      },
      {
        "title": "Revenue Attribution",
        "desc": "Note how you track conversions per channel."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Spend and sales by channel",
        "type": "textarea",
        "placeholder": "e.g. Meta: $1,000, $2,800. Google: $600, $2,700. TikTok: $300, $200.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your store or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Monthly Ad Spend",
        "type": "text",
        "placeholder": "e.g. $5,000/month across channels",
        "required": false
      }
    ],
    "output": "A table of channel, spend, sales, ROAS and decision; break-even ROAS if margin is given; budget move; what ROAS does not show.",
    "variations": 1
  },
  {
    "slug": "marketing-efficiency-ratio-tracker",
    "name": "Marketing Efficiency Ratio Tracker",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Works out MER: total sales against total ad spend.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "mer",
        "name": "MER",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "benchmarks",
        "name": "Benchmarks",
        "icon": "\ud83c\udfc6"
      },
      {
        "id": "insights",
        "name": "Insights",
        "icon": "\ud83d\udca1"
      }
    ],
    "tips": [
      {
        "title": "Total Revenue",
        "desc": "Share your monthly total revenue figure."
      },
      {
        "title": "Total Ad Spend",
        "desc": "Include all marketing costs, not just ads."
      },
      {
        "title": "Industry",
        "desc": "Specify your niche for relevant benchmarks."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Total sales and ad spend by month",
        "type": "textarea",
        "placeholder": "e.g. April: $20,000 sales, $4,000 ads. May: $22,000, $5,500.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your store or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Monthly Revenue",
        "type": "text",
        "placeholder": "e.g. $50,000/month",
        "required": false
      }
    ],
    "output": "MER per month with the formula; the trend; what extra spend brought in; spend limit that keeps your target; next step.",
    "variations": 1
  },
  {
    "slug": "cart-abandonment-analyzer",
    "name": "Cart Abandonment Analyzer",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Finds why carts are left and how to win them back.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "patterns",
        "name": "Patterns",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "recovery",
        "name": "Recovery",
        "icon": "\ud83d\udd01"
      },
      {
        "id": "sms",
        "name": "SMS/Push",
        "icon": "\ud83d\udcf2"
      }
    ],
    "tips": [
      {
        "title": "Current Rate",
        "desc": "Share your current cart abandonment rate."
      },
      {
        "title": "Recovery Tools",
        "desc": "List what recovery methods you currently use."
      },
      {
        "title": "Average Cart Value",
        "desc": "Provide your average cart value for ROI estimation."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Checkout steps and numbers",
        "type": "textarea",
        "placeholder": "e.g. 500 carts, 150 checkouts, 90 paid. Shipping shown last, $9.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your store or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Cart Abandonment Rate",
        "type": "text",
        "placeholder": "e.g. 72%",
        "required": false
      }
    ],
    "output": "Loss per step; likely reasons from the facts; fixes in order; one recovery email and one ad in full.",
    "variations": 1
  },
  {
    "slug": "customer-acquisition-cost-optimizer",
    "name": "Customer Acquisition Cost Optimizer",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Works out your cost per new customer and how to lower it.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "channels",
        "name": "Channels",
        "icon": "\ud83d\udce1"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "forecast",
        "name": "Forecast",
        "icon": "\ud83d\udd2e"
      }
    ],
    "tips": [
      {
        "title": "Ad Spend Per Channel",
        "desc": "Break down your spend across Meta, Google, TikTok, etc."
      },
      {
        "title": "New Customers",
        "desc": "How many new customers per month from each channel?"
      },
      {
        "title": "Target CAC",
        "desc": "What is your ideal cost to acquire a customer?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Spend and new customers by channel",
        "type": "textarea",
        "placeholder": "e.g. Meta $900, 20 new. Referral $100, 8 new. Target $30.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your store or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Current CAC",
        "type": "text",
        "placeholder": "e.g. $35 per customer",
        "required": false
      }
    ],
    "output": "A table of channel, spend, new customers, CAC and decision; the average; three ways to lower it; what you can afford if lifetime value is given.",
    "variations": 1
  },
  {
    "slug": "attribution-window-optimizer",
    "name": "Attribution Window Optimizer",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Chooses how many days after a click should count.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "windows",
        "name": "Windows",
        "icon": "\ud83e\ude9f"
      },
      {
        "id": "privacy",
        "name": "Privacy",
        "icon": "\ud83d\udd12"
      },
      {
        "id": "testing",
        "name": "Testing",
        "icon": "\ud83e\uddea"
      }
    ],
    "tips": [
      {
        "title": "Current Windows",
        "desc": "Share your current attribution settings per platform."
      },
      {
        "title": "Purchase Cycle",
        "desc": "How long does a typical buyer take to decide?"
      },
      {
        "title": "Privacy Setup",
        "desc": "Are you using CAPI, server-side tracking, or cookies?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Product and time to buy",
        "type": "textarea",
        "placeholder": "e.g. Sofa at $900, people take two weeks. Meta and Google ads.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your store or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Ad Platforms Used",
        "type": "text",
        "placeholder": "e.g. Meta, Google, TikTok",
        "required": false
      }
    ],
    "output": "Window to use per platform with the reason; how reports will change; how to compare platforms fairly; a simple on/off test.",
    "variations": 1
  },
  {
    "slug": "ecommerce-reporting-automator",
    "name": "Ecommerce Reporting Automator",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Writes your weekly or monthly shop report.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "schedule",
        "name": "Schedule",
        "icon": "\ud83d\udcc5"
      },
      {
        "id": "template",
        "name": "Template",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "export",
        "name": "Export",
        "icon": "\ud83d\udce4"
      }
    ],
    "tips": [
      {
        "title": "Report Frequency",
        "desc": "Weekly, bi-weekly, or monthly reports?"
      },
      {
        "title": "Key Metrics",
        "desc": "Which KPIs matter most to your team?"
      },
      {
        "title": "Audience",
        "desc": "Who reads these reports \u2014 CEO, marketing team, investors?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Numbers for the period",
        "type": "textarea",
        "placeholder": "e.g. This week 64 orders, $3,100. Last week 58, $2,700. Ads $500.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your store or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Report Frequency",
        "type": "text",
        "placeholder": "e.g. Weekly, Monthly",
        "required": false
      }
    ],
    "output": "Headline; a table with change; why it may have changed; top and weak products if given; actions. Say that it is not sent automatically.",
    "variations": 1
  },
  {
    "slug": "gross-margin-analyzer",
    "name": "Gross Margin Analyzer",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Works out margin per product and what to fix.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "products",
        "name": "Products",
        "icon": "\ud83d\udce6"
      },
      {
        "id": "erosion",
        "name": "Erosion",
        "icon": "\u26a0\ufe0f"
      },
      {
        "id": "pricing",
        "name": "Pricing",
        "icon": "\ud83d\udcb2"
      }
    ],
    "tips": [
      {
        "title": "Product Costs",
        "desc": "Share COGS for your main products."
      },
      {
        "title": "Selling Prices",
        "desc": "Include current retail prices."
      },
      {
        "title": "Margin Target",
        "desc": "What gross margin percentage do you target?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Price and cost per product",
        "type": "textarea",
        "placeholder": "e.g. Mug: price $18, cost $6. Poster: $12, cost $8, shipping $3.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your store or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Target Margin",
        "type": "text",
        "placeholder": "e.g. 60% gross margin",
        "required": false
      }
    ],
    "output": "A table of product, price, cost, profit and margin with the formula; the worst ones; the price needed to reach the target margin; what to do first.",
    "variations": 1
  },
  {
    "slug": "welcome-series-generator",
    "name": "Welcome Series Generator",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Writes the welcome emails for new subscribers.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "emails",
        "name": "Emails",
        "icon": "\ud83d\udce7"
      },
      {
        "id": "timing",
        "name": "Timing",
        "icon": "\u23f0"
      },
      {
        "id": "preview",
        "name": "Preview",
        "icon": "\ud83d\udc41\ufe0f"
      }
    ],
    "tips": [
      {
        "title": "Brand Voice",
        "desc": "Describe your brand tone \u2014 friendly, luxe, casual, etc."
      },
      {
        "title": "Welcome Offer",
        "desc": "Do you offer a first-purchase discount?"
      },
      {
        "title": "Series Length",
        "desc": "How many emails \u2014 3, 5, or 7-part series?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Shop, offer and tone",
        "type": "textarea",
        "placeholder": "e.g. Tea shop, 10% off first order, warm and calm.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your store or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Welcome Offer",
        "type": "text",
        "placeholder": "e.g. 15% off first order",
        "required": false
      }
    ],
    "output": "Three to four emails with send time, subject, preview text and full text; goal of each; what to stop if the person buys.",
    "variations": 1
  },
  {
    "slug": "post-purchase-follow-up-builder",
    "name": "Post-Purchase Follow-Up Builder",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Writes the emails customers get after buying.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "flow",
        "name": "Flow",
        "icon": "\ud83d\udd04"
      },
      {
        "id": "reviews",
        "name": "Reviews",
        "icon": "\u2b50"
      },
      {
        "id": "crosssell",
        "name": "Cross-Sell",
        "icon": "\ud83d\udecd\ufe0f"
      }
    ],
    "tips": [
      {
        "title": "Product Category",
        "desc": "What type of products do customers buy most?"
      },
      {
        "title": "Review Platform",
        "desc": "Where do you collect reviews \u2014 Yotpo, Judge.me, etc.?"
      },
      {
        "title": "Delivery Time",
        "desc": "Average delivery time to set follow-up timing."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Product and delivery time",
        "type": "textarea",
        "placeholder": "e.g. Skincare set, 4 days delivery, lasts 6 weeks.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your store or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Avg Delivery Time",
        "type": "text",
        "placeholder": "e.g. 3-5 business days",
        "required": false
      }
    ],
    "output": "Four messages: thank you, how to use, review request and next offer, each with timing, subject and full text. Ask for honest reviews only.",
    "variations": 1
  },
  {
    "slug": "customer-winback-flow-creator",
    "name": "Customer Winback Flow Creator",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Writes messages for customers who stopped buying.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "segments",
        "name": "Segments",
        "icon": "\ud83d\udc65"
      },
      {
        "id": "incentives",
        "name": "Incentives",
        "icon": "\ud83c\udf81"
      },
      {
        "id": "schedule",
        "name": "Schedule",
        "icon": "\ud83d\udcc5"
      }
    ],
    "tips": [
      {
        "title": "Lapse Period",
        "desc": "After how many days do you consider a customer lapsed?"
      },
      {
        "title": "Budget for Incentives",
        "desc": "What discounts or free gifts can you offer?"
      },
      {
        "title": "Past Campaigns",
        "desc": "Share results of any previous winback attempts."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Shop and how long they are gone",
        "type": "textarea",
        "placeholder": "e.g. Coffee beans, no order for 90 days, can offer free shipping.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your store or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Lapse Period",
        "type": "text",
        "placeholder": "e.g. 90 days since last purchase",
        "required": false
      }
    ],
    "output": "Three emails with timing, subject and full text from reminder to last message; who to leave out; when to stop writing.",
    "variations": 1
  },
  {
    "slug": "loyalty-vip-rewards-designer",
    "name": "Loyalty VIP Rewards Designer",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Designs a loyalty programme you can afford.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "tiers",
        "name": "Tiers",
        "icon": "\ud83c\udfc5"
      },
      {
        "id": "rewards",
        "name": "Rewards",
        "icon": "\ud83c\udf81"
      },
      {
        "id": "emails",
        "name": "Emails",
        "icon": "\ud83d\udce7"
      }
    ],
    "tips": [
      {
        "title": "Number of Tiers",
        "desc": "How many loyalty tiers \u2014 Bronze/Silver/Gold or custom?"
      },
      {
        "title": "Point System",
        "desc": "Points per dollar spent, or purchases-based?"
      },
      {
        "title": "VIP Perks",
        "desc": "What exclusive benefits do VIPs get?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Shop, average order and margin",
        "type": "textarea",
        "placeholder": "e.g. Pet food, $50 order, 30% margin, monthly buyers.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your store or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Industry",
        "type": "text",
        "placeholder": "e.g. Fashion, Beauty, Electronics",
        "required": false
      }
    ],
    "output": "A table of level, condition and reward; cost of the rewards against margin with the sum; launch email; simple rules text.",
    "variations": 1
  },
  {
    "slug": "replenishment-reminder-engine",
    "name": "Replenishment Reminder Engine",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Plans reminders before a product runs out.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "products",
        "name": "Products",
        "icon": "\ud83d\udce6"
      },
      {
        "id": "timing",
        "name": "Timing",
        "icon": "\u23f0"
      },
      {
        "id": "channels",
        "name": "Channels",
        "icon": "\ud83d\udcf2"
      }
    ],
    "tips": [
      {
        "title": "Consumable Products",
        "desc": "Which products need regular replenishment?"
      },
      {
        "title": "Avg Usage Period",
        "desc": "How long does a typical supply last?"
      },
      {
        "title": "Channels",
        "desc": "Email, SMS, push \u2014 which channels do you use?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Product and how long it lasts",
        "type": "textarea",
        "placeholder": "e.g. 30-day vitamin pack, delivery takes 3 days.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Product Name(s)",
        "type": "text",
        "placeholder": "e.g. Skincare set, Coffee beans",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Avg Usage Period",
        "type": "text",
        "placeholder": "e.g. 30 days, 60 days",
        "required": false
      }
    ],
    "output": "Send day worked out from use and delivery time; three messages in full; offer for a subscription; who should not get it.",
    "variations": 1
  },
  {
    "slug": "milestone-email-automator",
    "name": "Milestone Email Automator",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Writes birthday and anniversary emails.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "milestones",
        "name": "Milestones",
        "icon": "\ud83c\udf82"
      },
      {
        "id": "offers",
        "name": "Offers",
        "icon": "\ud83c\udf81"
      },
      {
        "id": "preview",
        "name": "Preview",
        "icon": "\ud83d\udc41\ufe0f"
      }
    ],
    "tips": [
      {
        "title": "Milestone Types",
        "desc": "Birthday, signup anniversary, first purchase anniversary?"
      },
      {
        "title": "Discount Type",
        "desc": "Percentage off, free shipping, or gift with purchase?"
      },
      {
        "title": "Send Timing",
        "desc": "Send on the day, or a few days before?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Shop, milestones and gift",
        "type": "textarea",
        "placeholder": "e.g. Jewellery, birthday and one year as a customer, 15% off.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your store or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Milestone Types",
        "type": "text",
        "placeholder": "e.g. Birthday, Anniversary",
        "required": false
      }
    ],
    "output": "One email per milestone with trigger, subject and full text; how long the gift is valid; the data you need and how to ask for it.",
    "variations": 1
  },
  {
    "slug": "cross-sell-upsell-flow-builder",
    "name": "Cross-Sell Upsell Flow Builder",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Plans what to offer after each purchase.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "pairings",
        "name": "Pairings",
        "icon": "\ud83d\udd17"
      },
      {
        "id": "emails",
        "name": "Emails",
        "icon": "\ud83d\udce7"
      },
      {
        "id": "timing",
        "name": "Timing",
        "icon": "\u23f0"
      }
    ],
    "tips": [
      {
        "title": "Top Products",
        "desc": "List your best-selling products to build pairings around."
      },
      {
        "title": "Complementary Items",
        "desc": "What accessories or add-ons go well together?"
      },
      {
        "title": "Price Range",
        "desc": "Upsell to same tier or premium products?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Products and prices",
        "type": "textarea",
        "placeholder": "e.g. Camera $400, bag $45, memory card $20, cleaning kit $15.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Top Products",
        "type": "text",
        "placeholder": "e.g. Running shoes, Yoga mats",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Upsell Strategy",
        "type": "text",
        "placeholder": "e.g. Bundle discount, Premium upgrade",
        "required": false
      }
    ],
    "output": "A table of bought, offer, when and why; two emails in full; text for the cart; a bundle with price and saving worked out.",
    "variations": 1
  },
  {
    "slug": "ecommerce-workflow-automator",
    "name": "Ecommerce Workflow Automator",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Designs IF/THEN workflows for your shop.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "triggers",
        "name": "Triggers",
        "icon": "\u26a1"
      },
      {
        "id": "actions",
        "name": "Actions",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "flows",
        "name": "Flows",
        "icon": "\ud83d\udd04"
      }
    ],
    "tips": [
      {
        "title": "Trigger Events",
        "desc": "New order, abandoned cart, signup, review posted?"
      },
      {
        "title": "Connected Tools",
        "desc": "What tools do you use \u2014 Klaviyo, Zapier, Slack?"
      },
      {
        "title": "Priority Workflow",
        "desc": "Which workflow is most urgent to automate?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "What should happen, and your tools",
        "type": "textarea",
        "placeholder": "e.g. If stock is under 5, pause the ad and tell me. Shopify, Meta.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your store or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Connected Tools",
        "type": "text",
        "placeholder": "e.g. Klaviyo, Shopify, Slack",
        "required": false
      }
    ],
    "output": "A table of trigger, condition, action and tool; message texts; order to build; test for each one.",
    "variations": 1
  },
  {
    "slug": "omnichannel-campaign-orchestrator",
    "name": "Omnichannel Campaign Orchestrator",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Plans one campaign across email, SMS, social and ads.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "journey",
        "name": "Journey",
        "icon": "\ud83d\uddfa\ufe0f"
      },
      {
        "id": "channels",
        "name": "Channels",
        "icon": "\ud83d\udce1"
      },
      {
        "id": "schedule",
        "name": "Schedule",
        "icon": "\ud83d\udcc5"
      }
    ],
    "tips": [
      {
        "title": "Active Channels",
        "desc": "List all marketing channels you use."
      },
      {
        "title": "Campaign Goal",
        "desc": "Launch, sale, seasonal, or always-on?"
      },
      {
        "title": "Audience Segments",
        "desc": "Who are you targeting \u2014 new, returning, VIP?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Offer, dates and audience",
        "type": "textarea",
        "placeholder": "e.g. Spring sale 20% off, 1-5 April, past buyers and new visitors.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Campaign Name",
        "type": "text",
        "placeholder": "e.g. Summer Sale 2026",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Marketing Channels",
        "type": "text",
        "placeholder": "e.g. Email, SMS, Meta Ads, Google Ads",
        "required": false
      }
    ],
    "output": "A timeline table of day, channel, audience and message; the key texts in full; how to avoid sending too much; what to measure.",
    "variations": 1
  },
  {
    "slug": "advantage-plus-campaign-builder",
    "name": "Advantage Plus Campaign Builder",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Prepares an Advantage+ sales campaign.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "setup",
        "name": "Setup",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "audience",
        "name": "Audience",
        "icon": "\ud83d\udc65"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83c\udfaf"
      }
    ],
    "tips": [
      {
        "title": "Product Catalog",
        "desc": "Is your Meta product catalog connected and up to date?"
      },
      {
        "title": "Daily Budget",
        "desc": "What daily budget are you allocating?"
      },
      {
        "title": "Target ROAS",
        "desc": "What return on ad spend are you aiming for?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Products, budget and past results",
        "type": "textarea",
        "placeholder": "e.g. Yoga mats, $70 a day, 90 sales last month, 4 ads.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your store or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Daily Budget",
        "type": "text",
        "placeholder": "e.g. $100/day",
        "required": false
      }
    ],
    "output": "Ready or not, with the reason; settings; creatives to load with text for three ads; budget plan; what to check after seven days.",
    "variations": 1
  },
  {
    "slug": "google-shopping-optimizer",
    "name": "Google Shopping Optimizer",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Improves your Google Shopping results.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "feed",
        "name": "Feed",
        "icon": "\ud83d\udccb"
      },
      {
        "id": "bids",
        "name": "Bids",
        "icon": "\ud83d\udcb0"
      },
      {
        "id": "negatives",
        "name": "Negatives",
        "icon": "\ud83d\udeab"
      }
    ],
    "tips": [
      {
        "title": "Product Feed Size",
        "desc": "How many SKUs are in your feed?"
      },
      {
        "title": "Current ROAS",
        "desc": "What is your current Google Shopping ROAS?"
      },
      {
        "title": "Bid Strategy",
        "desc": "Manual CPC, Target ROAS, or Maximize Conversions?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Products, results and titles",
        "type": "textarea",
        "placeholder": "e.g. 120 lamps, ROAS 2, title \"Lamp 4431 blue\".",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your store or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Number of SKUs",
        "type": "text",
        "placeholder": "e.g. 500 products",
        "required": false
      }
    ],
    "output": "Better titles in a table; campaign split; negatives; bid advice by product group; feed problems to fix first.",
    "variations": 1
  },
  {
    "slug": "tiktok-ecommerce-ad-creator",
    "name": "TikTok Ecommerce Ad Creator",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Writes TikTok ads for shop products.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "script",
        "name": "Script",
        "icon": "\ud83c\udfac"
      },
      {
        "id": "hooks",
        "name": "Hooks",
        "icon": "\ud83e\ude9d"
      },
      {
        "id": "brief",
        "name": "Brief",
        "icon": "\ud83d\udcdd"
      }
    ],
    "tips": [
      {
        "title": "Product Type",
        "desc": "What product are you promoting?"
      },
      {
        "title": "Target Audience",
        "desc": "Age range, interests, and buying behavior."
      },
      {
        "title": "Content Style",
        "desc": "UGC, talking head, product demo, or trend-based?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Product and its best moment",
        "type": "textarea",
        "placeholder": "e.g. Stain remover pen, coffee on a white shirt, $9.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Product Name",
        "type": "text",
        "placeholder": "Your product name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Target Audience",
        "type": "text",
        "placeholder": "e.g. Gen Z women 18-25, beauty enthusiasts",
        "required": false
      }
    ],
    "output": "One script in a table of seconds, picture, voice and words on screen; hook in two seconds; caption; who should film it.",
    "variations": 3
  },
  {
    "slug": "performance-max-campaign-manager",
    "name": "Performance Max Campaign Manager",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Plans asset groups and signals for Performance Max.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "assets",
        "name": "Assets",
        "icon": "\ud83d\uddbc\ufe0f"
      },
      {
        "id": "signals",
        "name": "Signals",
        "icon": "\ud83d\udce1"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83c\udfaf"
      }
    ],
    "tips": [
      {
        "title": "Asset Groups",
        "desc": "How many asset groups do you want to create?"
      },
      {
        "title": "Audience Signals",
        "desc": "Describe your ideal customer segments."
      },
      {
        "title": "Campaign Goal",
        "desc": "Sales, leads, or store visits?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Products, goal and budget",
        "type": "textarea",
        "placeholder": "e.g. Baby clothes, 3 collections, ROAS target 4, $60 a day.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your store or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Campaign Goal",
        "type": "text",
        "placeholder": "e.g. Online sales, Target ROAS 400%",
        "required": false
      }
    ],
    "output": "Asset groups in a table with products, audience signal and message; headlines up to 30 and descriptions up to 90 for the first group; images to make; first month plan.",
    "variations": 1
  },
  {
    "slug": "ad-budget-allocator",
    "name": "Ad Budget Allocator",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Splits ad money between platforms by results.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "allocation",
        "name": "Allocation",
        "icon": "\ud83d\udcb0"
      },
      {
        "id": "performance",
        "name": "Performance",
        "icon": "\ud83d\udcc8"
      },
      {
        "id": "simulate",
        "name": "Simulate",
        "icon": "\ud83d\udd2e"
      }
    ],
    "tips": [
      {
        "title": "Total Budget",
        "desc": "What is your total monthly ad budget?"
      },
      {
        "title": "Current Split",
        "desc": "How is budget currently split across channels?"
      },
      {
        "title": "Goal",
        "desc": "Maximize ROAS, minimize CAC, or scale volume?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Results by platform",
        "type": "textarea",
        "placeholder": "e.g. Meta $1,000 ROAS 2.5, Google $500 ROAS 4, TikTok $0. Budget $2,000.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your store or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Monthly Budget",
        "type": "text",
        "placeholder": "e.g. $10,000/month total",
        "required": false
      }
    ],
    "output": "A table of platform, now, new, reason that adds up to the budget; test share; when to shift again.",
    "variations": 1
  },
  {
    "slug": "retargeting-funnel-builder",
    "name": "Retargeting Funnel Builder",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Plans ads for people who already know you.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "stages",
        "name": "Stages",
        "icon": "\ud83d\udd3b"
      },
      {
        "id": "creatives",
        "name": "Creatives",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "budget",
        "name": "Budget",
        "icon": "\ud83d\udcb0"
      }
    ],
    "tips": [
      {
        "title": "Pixel Setup",
        "desc": "Are Meta Pixel and Google Tag properly installed?"
      },
      {
        "title": "Funnel Stages",
        "desc": "How many retargeting stages \u2014 2, 3, or 4?"
      },
      {
        "title": "Exclusion Windows",
        "desc": "How long after purchase do you exclude buyers?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Shop, traffic and platforms",
        "type": "textarea",
        "placeholder": "e.g. 6,000 visits a month, 300 carts, Meta and Google.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your store or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Ad Platforms",
        "type": "text",
        "placeholder": "e.g. Meta, Google, TikTok",
        "required": false
      }
    ],
    "output": "A table of group, days since visit, message, offer and exclusion; one ad in full per group; how often to show it; budget.",
    "variations": 1
  },
  {
    "slug": "social-commerce-ad-launcher",
    "name": "Social Commerce Ad Launcher",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Prepares shoppable ads for Facebook, Instagram and Pinterest.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "catalog",
        "name": "Catalog",
        "icon": "\ud83d\uded2"
      },
      {
        "id": "platforms",
        "name": "Platforms",
        "icon": "\ud83d\udcf1"
      },
      {
        "id": "launch",
        "name": "Launch",
        "icon": "\ud83d\ude80"
      }
    ],
    "tips": [
      {
        "title": "Product Catalog",
        "desc": "Is your catalog synced with Facebook and Pinterest?"
      },
      {
        "title": "Top Products",
        "desc": "Which products to feature in shoppable ads?"
      },
      {
        "title": "Budget Split",
        "desc": "How to allocate across FB Shop, IG Shop, Pinterest?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Products and shop status",
        "type": "textarea",
        "placeholder": "e.g. 30 scarves, Instagram Shop approved, gift season.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your store or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Platforms",
        "type": "text",
        "placeholder": "e.g. Facebook Shop, Instagram, Pinterest",
        "required": false
      }
    ],
    "output": "Setup check; products to lead with; one ad per platform in full; tags and catalog details to check; launch order.",
    "variations": 1,
    "picture": true
  },
  {
    "slug": "amazon-ppc-optimizer",
    "name": "Amazon PPC Optimizer",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Improves your Amazon ads from your report.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "keywords",
        "name": "Keywords",
        "icon": "\ud83d\udd11"
      },
      {
        "id": "bids",
        "name": "Bids",
        "icon": "\ud83d\udcb0"
      },
      {
        "id": "reports",
        "name": "Reports",
        "icon": "\ud83d\udccb"
      }
    ],
    "tips": [
      {
        "title": "Campaign Type",
        "desc": "Sponsored Products, Brands, or Display?"
      },
      {
        "title": "ACoS Target",
        "desc": "What is your target Advertising Cost of Sales?"
      },
      {
        "title": "Product ASINs",
        "desc": "List your main product ASINs to optimize."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Search terms or campaign results",
        "type": "textarea",
        "placeholder": "e.g. \"garlic press\": $40, 9 orders, $180 sales. \"kitchen gifts\": $35, 0.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Brand / Product Name",
        "type": "text",
        "placeholder": "Your Amazon brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Target ACoS",
        "type": "text",
        "placeholder": "e.g. 25% ACoS",
        "required": false
      }
    ],
    "output": "ACoS per row with the formula; a table of term and action (raise, lower, negative, move to exact); campaign structure; next check.",
    "variations": 1
  },
  {
    "slug": "creative-fatigue-detector",
    "name": "Creative Fatigue Detector",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Checks if your shop's ads are wearing out.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "monitor",
        "name": "Monitor",
        "icon": "\ud83d\udce1"
      },
      {
        "id": "alerts",
        "name": "Alerts",
        "icon": "\ud83d\udd14"
      },
      {
        "id": "refresh",
        "name": "Refresh",
        "icon": "\ud83d\udd04"
      }
    ],
    "tips": [
      {
        "title": "Active Creatives",
        "desc": "How many ad creatives are currently running?"
      },
      {
        "title": "Fatigue Threshold",
        "desc": "When do you consider a creative fatigued \u2014 CTR drop, frequency?"
      },
      {
        "title": "Creative Types",
        "desc": "Images, videos, carousels, or all?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Ad numbers by week",
        "type": "textarea",
        "placeholder": "e.g. Week 1 CTR 1.9%, week 3 1.1%, frequency 3.5.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your store or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Ad Platform",
        "type": "text",
        "placeholder": "e.g. Meta, Google, TikTok",
        "required": false
      }
    ],
    "output": "Verdict with the change worked out; replace now or later; two fresh versions of the ad in full; limits to watch.",
    "variations": 1,
    "picture": true
  },
  {
    "slug": "shopify-store-audit",
    "name": "Shopify Store Audit",
    "badge": "Shopify",
    "badgeColor": "#95bf47",
    "description": "Reviews your Shopify store from what you describe. It does not open the store.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "ux",
        "name": "UX",
        "icon": "\ud83c\udfa8"
      },
      {
        "id": "speed",
        "name": "Speed",
        "icon": "\u26a1"
      },
      {
        "id": "mobile",
        "name": "Mobile",
        "icon": "\ud83d\udcf1"
      }
    ],
    "tips": [
      {
        "title": "Store URL",
        "desc": "Add your store address and describe what shoppers see."
      },
      {
        "title": "Pain Points",
        "desc": "What specific issues are you experiencing?"
      },
      {
        "title": "Conversion Rate",
        "desc": "What is your current store conversion rate?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "What your store looks like",
        "type": "textarea",
        "placeholder": "Describe the homepage, product page, menu and checkout, or paste the text.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store URL",
        "type": "text",
        "placeholder": "https://yourstore.myshopify.com",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Main Issue",
        "type": "text",
        "placeholder": "e.g. Low conversion, slow loading, high bounce",
        "required": false
      }
    ],
    "output": "A table of area, problem from the description, fix and priority; a checklist to go through on your phone; first three fixes.",
    "variations": 1
  },
  {
    "slug": "shopify-seo-optimizer",
    "name": "Shopify SEO Optimizer",
    "badge": "Shopify",
    "badgeColor": "#95bf47",
    "description": "Writes search titles, descriptions and alt text for your Shopify pages.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "meta",
        "name": "Meta Tags",
        "icon": "\ud83c\udff7\ufe0f"
      },
      {
        "id": "schema",
        "name": "Schema",
        "icon": "\ud83d\udcd0"
      },
      {
        "id": "audit",
        "name": "Audit",
        "icon": "\ud83d\udd0d"
      }
    ],
    "tips": [
      {
        "title": "Target Keywords",
        "desc": "What keywords do you want to rank for?"
      },
      {
        "title": "Product Count",
        "desc": "How many products need SEO optimization?"
      },
      {
        "title": "Current Rankings",
        "desc": "What pages currently rank and for which terms?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Products or collections",
        "type": "textarea",
        "placeholder": "e.g. Collection: Wool socks. Product: Merino hiking sock, grey, $16.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store URL",
        "type": "text",
        "placeholder": "https://yourstore.myshopify.com",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Target Keywords",
        "type": "text",
        "placeholder": "e.g. organic skincare, vegan beauty products",
        "required": false
      }
    ],
    "output": "A table of page, title up to 60 characters, description up to 155 and alt text; where to paste each in Shopify; product structured data only if price and stock were given.",
    "variations": 1
  },
  {
    "slug": "shopify-email-flow-builder",
    "name": "Shopify Email Flow Builder",
    "badge": "Shopify",
    "badgeColor": "#95bf47",
    "description": "Writes welcome, cart and win-back emails for your store.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "flows",
        "name": "Flows",
        "icon": "\ud83d\udd04"
      },
      {
        "id": "emails",
        "name": "Emails",
        "icon": "\ud83d\udce7"
      },
      {
        "id": "preview",
        "name": "Preview",
        "icon": "\ud83d\udc41\ufe0f"
      }
    ],
    "tips": [
      {
        "title": "Email Platform",
        "desc": "Klaviyo, Omnisend, Mailchimp, or Shopify Email?"
      },
      {
        "title": "Priority Flow",
        "desc": "Which flow is most important \u2014 cart, welcome, or winback?"
      },
      {
        "title": "Brand Voice",
        "desc": "Describe your brand tone for email copy."
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Store, products and offer",
        "type": "textarea",
        "placeholder": "e.g. Candle store, 10% welcome code HELLO10, cosy tone.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your Shopify store name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Email Platform",
        "type": "text",
        "placeholder": "e.g. Klaviyo, Omnisend",
        "required": false
      }
    ],
    "output": "Three flows, each with trigger, timing, subject and full email text; settings to switch on. Use only codes the user gave.",
    "variations": 1
  },
  {
    "slug": "shopify-theme-conversion-optimizer",
    "name": "Shopify Theme Conversion Optimizer",
    "badge": "Shopify",
    "badgeColor": "#95bf47",
    "description": "Suggests changes and code for your Shopify theme.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "issues",
        "name": "Issues",
        "icon": "\u26a0\ufe0f"
      },
      {
        "id": "fixes",
        "name": "Fixes",
        "icon": "\ud83d\udd27"
      },
      {
        "id": "code",
        "name": "Code",
        "icon": "\ud83d\udcbb"
      }
    ],
    "tips": [
      {
        "title": "Theme Name",
        "desc": "Which Shopify theme are you using \u2014 Dawn, Debut, custom?"
      },
      {
        "title": "Checkout Issues",
        "desc": "Where do most customers abandon \u2014 cart, checkout, payment?"
      },
      {
        "title": "Mobile vs Desktop",
        "desc": "Is the issue worse on mobile or desktop?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Theme, page and problem",
        "type": "textarea",
        "placeholder": "e.g. Dawn, product page, few people press Add to cart on mobile.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store URL",
        "type": "text",
        "placeholder": "https://yourstore.myshopify.com",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Shopify Theme",
        "type": "text",
        "placeholder": "e.g. Dawn 2.0, Debut, Custom",
        "required": false
      }
    ],
    "output": "Likely reasons; changes in the theme editor first; code in a code block only where needed, with the file name; backup step; how to measure.",
    "variations": 1
  },
  {
    "slug": "shopify-product-page-enhancer",
    "name": "Shopify Product Page Enhancer",
    "badge": "Shopify",
    "badgeColor": "#95bf47",
    "description": "Rewrites a product title, description and bullets.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "titles",
        "name": "Titles",
        "icon": "\ud83d\udcdd"
      },
      {
        "id": "descriptions",
        "name": "Descriptions",
        "icon": "\ud83d\udcc4"
      },
      {
        "id": "bullets",
        "name": "Bullets",
        "icon": "\ud83d\udd39"
      }
    ],
    "tips": [
      {
        "title": "Product URL",
        "desc": "Share the product page you want to enhance."
      },
      {
        "title": "Target Keywords",
        "desc": "What search terms should this product rank for?"
      },
      {
        "title": "Unique Selling Points",
        "desc": "What makes your product stand out from competitors?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Current product page",
        "type": "textarea",
        "placeholder": "Paste the title, description and facts such as size and material.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Product Name",
        "type": "text",
        "placeholder": "Your product name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Target Keywords",
        "type": "text",
        "placeholder": "e.g. wireless earbuds, noise cancelling",
        "required": false
      }
    ],
    "output": "New title; description; five bullets from real facts; search title up to 60 and description up to 155 characters; photos to add.",
    "variations": 1
  },
  {
    "slug": "shopify-upsell-strategy-generator",
    "name": "Shopify Upsell Strategy Generator",
    "badge": "Shopify",
    "badgeColor": "#95bf47",
    "description": "Plans bundles and offers that raise order value.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "bundles",
        "name": "Bundles",
        "icon": "\ud83d\udce6"
      },
      {
        "id": "upsells",
        "name": "Upsells",
        "icon": "\u2b06\ufe0f"
      },
      {
        "id": "discounts",
        "name": "Discounts",
        "icon": "\ud83d\udcb2"
      }
    ],
    "tips": [
      {
        "title": "Best Sellers",
        "desc": "List your top 5 selling products."
      },
      {
        "title": "AOV Goal",
        "desc": "What average order value are you targeting?"
      },
      {
        "title": "Current AOV",
        "desc": "What is your current average order value?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Products, prices and average order",
        "type": "textarea",
        "placeholder": "e.g. Average order $38. Shampoo $16, conditioner $16, brush $12.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your Shopify store name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Current AOV",
        "type": "text",
        "placeholder": "e.g. $65",
        "required": false
      }
    ],
    "output": "Offers in a table with price, saving and new order value worked out; where to show each; text for the offer; what to test first.",
    "variations": 1
  },
  {
    "slug": "shopify-trust-badge-optimizer",
    "name": "Shopify Trust Badge Optimizer",
    "badge": "Shopify",
    "badgeColor": "#95bf47",
    "description": "Plans honest trust signals for your store.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "badges",
        "name": "Badges",
        "icon": "\ud83d\udee1\ufe0f"
      },
      {
        "id": "proof",
        "name": "Social Proof",
        "icon": "\u2b50"
      },
      {
        "id": "placement",
        "name": "Placement",
        "icon": "\ud83d\udccd"
      }
    ],
    "tips": [
      {
        "title": "Store Niche",
        "desc": "What do you sell \u2014 fashion, electronics, supplements?"
      },
      {
        "title": "Trust Issues",
        "desc": "What objections do customers typically have?"
      },
      {
        "title": "Existing Badges",
        "desc": "What trust elements do you currently display?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "What you sell and what you can promise",
        "type": "textarea",
        "placeholder": "e.g. Supplements, lab tested, 30-day returns, pays by card and PayPal.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store URL",
        "type": "text",
        "placeholder": "https://yourstore.myshopify.com",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Store Niche",
        "type": "text",
        "placeholder": "e.g. Luxury fashion, Health supplements",
        "required": false
      }
    ],
    "output": "A table of signal, text, place and proof needed; only promises the user stated; what not to show without proof; product page block text.",
    "variations": 1
  },
  {
    "slug": "shopify-app-stack-advisor",
    "name": "Shopify App Stack Advisor",
    "badge": "Shopify",
    "badgeColor": "#95bf47",
    "description": "Suggests which kinds of Shopify apps you need.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "apps",
        "name": "Apps",
        "icon": "\ud83d\udcf1"
      },
      {
        "id": "compare",
        "name": "Compare",
        "icon": "\u2696\ufe0f"
      },
      {
        "id": "budget",
        "name": "Budget",
        "icon": "\ud83d\udcb0"
      }
    ],
    "tips": [
      {
        "title": "Monthly Revenue",
        "desc": "What is your store's monthly revenue tier?"
      },
      {
        "title": "Current Apps",
        "desc": "List apps you currently use."
      },
      {
        "title": "Pain Points",
        "desc": "What marketing tasks feel hardest or most manual?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Sales, current apps and problem",
        "type": "textarea",
        "placeholder": "e.g. $8k a month, Klaviyo, two review apps, site feels slow.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your Shopify store name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Monthly Revenue",
        "type": "text",
        "placeholder": "e.g. $10K-$50K/month",
        "required": false
      }
    ],
    "output": "Keep, remove and add lists with reasons; a table of job, app type and must-have features; order to install. Say that prices must be checked in the App Store.",
    "variations": 1
  },
  {
    "slug": "dynamic-pricing-optimizer",
    "name": "Dynamic Pricing Optimizer",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Helps you set prices from cost, rivals and demand.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "competitors",
        "name": "Competitors",
        "icon": "\ud83c\udfea"
      },
      {
        "id": "strategy",
        "name": "Strategy",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "simulate",
        "name": "Simulate",
        "icon": "\ud83d\udd2e"
      }
    ],
    "tips": [
      {
        "title": "Product Category",
        "desc": "What products need pricing optimization?"
      },
      {
        "title": "Competitors",
        "desc": "List your top 3-5 competitors."
      },
      {
        "title": "Margin Floor",
        "desc": "What is your minimum acceptable margin?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Product, cost, price and rivals",
        "type": "textarea",
        "placeholder": "e.g. Desk lamp: cost $14, price $35, rivals $32 and $45, 20 sold a month.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Product Category",
        "type": "text",
        "placeholder": "e.g. Electronics, Fashion, Beauty",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Top Competitors",
        "type": "text",
        "placeholder": "e.g. Amazon, Walmart, Target",
        "required": false
      }
    ],
    "output": "Margin now; two or three price options in a table with margin and sales needed to earn the same profit, with the sum; recommendation; how to test it.",
    "variations": 1
  },
  {
    "slug": "predictive-inventory-manager",
    "name": "Predictive Inventory Manager",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Works out when to reorder and how much.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "forecast",
        "name": "Forecast",
        "icon": "\ud83d\udd2e"
      },
      {
        "id": "reorder",
        "name": "Reorder",
        "icon": "\ud83d\udce6"
      },
      {
        "id": "deadstock",
        "name": "Deadstock",
        "icon": "\u26a0\ufe0f"
      }
    ],
    "tips": [
      {
        "title": "SKU Count",
        "desc": "How many unique SKUs do you manage?"
      },
      {
        "title": "Lead Time",
        "desc": "What is your average supplier lead time?"
      },
      {
        "title": "Seasonality",
        "desc": "Do you have strong seasonal demand patterns?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Stock, sales and delivery time",
        "type": "textarea",
        "placeholder": "e.g. Blue bottle: 80 in stock, 5 sold a day, supplier needs 10 days.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your store or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Number of SKUs",
        "type": "text",
        "placeholder": "e.g. 200 SKUs",
        "required": false
      }
    ],
    "output": "A table of product, days left, reorder point and amount with formulas; slow stock and what to do; what could change it.",
    "variations": 1
  },
  {
    "slug": "ecommerce-chatbot-builder",
    "name": "Ecommerce Chatbot Builder",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Writes the answers and flows for a shop chatbot.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "script",
        "name": "Script",
        "icon": "\ud83d\udcac"
      },
      {
        "id": "faq",
        "name": "FAQ",
        "icon": "\u2753"
      },
      {
        "id": "test",
        "name": "Test",
        "icon": "\ud83e\uddea"
      }
    ],
    "tips": [
      {
        "title": "Top Questions",
        "desc": "What do customers ask most often?"
      },
      {
        "title": "Policies",
        "desc": "Share your shipping, return, and refund policies."
      },
      {
        "title": "Tone",
        "desc": "Friendly, professional, or casual chatbot voice?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Facts and common questions",
        "type": "textarea",
        "placeholder": "e.g. Delivery 3 days, returns 30 days, sizes run small, hours 9-5.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your store or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Top Customer Questions",
        "type": "text",
        "placeholder": "e.g. Shipping time, Return policy, Order tracking",
        "required": false
      }
    ],
    "output": "Welcome message; buttons; a table of question and answer using only the facts given; when to hand over to a person; messages for when it does not know.",
    "variations": 1
  },
  {
    "slug": "ecommerce-growth-roadmap-generator",
    "name": "Ecommerce Growth Roadmap Generator",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Plans 12 months of growth for your shop.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "roadmap",
        "name": "Roadmap",
        "icon": "\ud83d\uddfa\ufe0f"
      },
      {
        "id": "milestones",
        "name": "Milestones",
        "icon": "\ud83c\udfc6"
      },
      {
        "id": "budget",
        "name": "Budget",
        "icon": "\ud83d\udcb0"
      }
    ],
    "tips": [
      {
        "title": "Current Revenue",
        "desc": "What is your current monthly revenue?"
      },
      {
        "title": "Growth Target",
        "desc": "Where do you want to be in 12 months?"
      },
      {
        "title": "Budget",
        "desc": "What is your monthly marketing budget?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Shop, sales today and target",
        "type": "textarea",
        "placeholder": "e.g. Skincare, $6k a month, want $15k, 10 hours a week, $800 ads.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your store or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Revenue Target",
        "type": "text",
        "placeholder": "e.g. $100K/month in 12 months",
        "required": false
      }
    ],
    "output": "Gap and what must change, with the sums; plan by quarter in a table; first 30 days in detail; numbers to check monthly.",
    "variations": 1
  },
  {
    "slug": "platform-expansion-planner",
    "name": "Platform Expansion Planner",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Decides which sales channel to add next.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "analysis",
        "name": "Analysis",
        "icon": "\ud83d\udd0d"
      },
      {
        "id": "platforms",
        "name": "Platforms",
        "icon": "\ud83d\udcf1"
      },
      {
        "id": "timeline",
        "name": "Timeline",
        "icon": "\ud83d\udcc5"
      }
    ],
    "tips": [
      {
        "title": "Current Platforms",
        "desc": "Where do you currently sell and advertise?"
      },
      {
        "title": "Audience Demo",
        "desc": "What is your target customer age and interests?"
      },
      {
        "title": "Budget for Expansion",
        "desc": "How much can you invest in new channels?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Shop, products and results",
        "type": "textarea",
        "placeholder": "e.g. Handmade bags, Etsy and Instagram, $3k a month, 2 people.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Store / Brand Name",
        "type": "text",
        "placeholder": "Your store or brand name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Current Platforms",
        "type": "text",
        "placeholder": "e.g. Shopify + Meta Ads + Google Ads",
        "required": false
      }
    ],
    "output": "A table of channel, fit, work, cost to check and risk; the one to choose and why; 60-day plan; when to stop.",
    "variations": 1
  },
  {
    "slug": "ecommerce-ab-test-planner",
    "name": "Ecommerce A/B Test Planner",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Plans a shop test with a realistic sample size.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "hypotheses",
        "name": "Hypotheses",
        "icon": "\ud83d\udca1"
      },
      {
        "id": "setup",
        "name": "Setup",
        "icon": "\u2699\ufe0f"
      },
      {
        "id": "calculator",
        "name": "Calculator",
        "icon": "\ud83e\uddee"
      }
    ],
    "tips": [
      {
        "title": "Test Area",
        "desc": "Product page, landing page, email, or ad creative?"
      },
      {
        "title": "Monthly Traffic",
        "desc": "How much traffic does the page get per month?"
      },
      {
        "title": "Current Metric",
        "desc": "What is the current conversion rate to improve?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Page, idea and traffic",
        "type": "textarea",
        "placeholder": "e.g. Product page, 3,000 visits a month, converts 2%, test a bigger photo.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Page / Campaign Name",
        "type": "text",
        "placeholder": "e.g. Product page, Email subject line",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Monthly Traffic",
        "type": "text",
        "placeholder": "e.g. 10,000 visitors/month",
        "required": false
      }
    ],
    "output": "Hypothesis; versions A and B; number to measure; rough visitors and weeks needed with the assumption shown; what to do if traffic is too low; decision rule.",
    "variations": 1
  },
  {
    "slug": "voice-search-product-optimizer",
    "name": "Voice Search Product Optimizer",
    "badge": "E-commerce",
    "badgeColor": "#f6ad55",
    "description": "Rewrites product text for spoken questions.",
    "heroVideo": "/media/videos/e-commerce-online-shopping-4k-2025-12-09-06-33-23-utc.mp4",
    "tabs": [
      {
        "id": "overview",
        "name": "Overview",
        "icon": "\ud83d\udcca"
      },
      {
        "id": "keywords",
        "name": "Keywords",
        "icon": "\ud83d\udde3\ufe0f"
      },
      {
        "id": "optimize",
        "name": "Optimize",
        "icon": "\ud83c\udfaf"
      },
      {
        "id": "preview",
        "name": "Preview",
        "icon": "\ud83d\udc41\ufe0f"
      }
    ],
    "tips": [
      {
        "title": "Product Type",
        "desc": "What products need voice search optimization?"
      },
      {
        "title": "Target Queries",
        "desc": "What questions do shoppers ask about your products?"
      },
      {
        "title": "Voice Assistants",
        "desc": "Alexa, Google Assistant, Siri \u2014 which matters most?"
      }
    ],
    "formFields": [
      {
        "name": "mainInput",
        "label": "Product and facts",
        "type": "textarea",
        "placeholder": "e.g. Cordless drill, 18V, 1.2 kg, for home use, $69.",
        "required": true
      },
      {
        "name": "productName",
        "label": "Product Name",
        "type": "text",
        "placeholder": "Your product name",
        "required": false
      },
      {
        "name": "targetMarket",
        "label": "Voice Assistant",
        "type": "text",
        "placeholder": "e.g. Alexa, Google Assistant, Siri",
        "required": false
      }
    ],
    "output": "Likely spoken questions; short answers under 30 words from the facts; a product text that includes them; FAQ for the page.",
    "variations": 1
  }
]
;
