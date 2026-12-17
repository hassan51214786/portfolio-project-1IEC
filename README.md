<p align="center">
  <img src="./cover.svg" alt="QuickNotify · IEC Portfolio Project 1 · Hassan Ali. A form submission triggers a lead log, two emails and a Slack alert." width="100%">
</p>

<p align="center">
  <a href="https://hassan51214786.github.io/portfolio-project-1IEC/"><strong>Open portfolio ↗</strong></a> &nbsp; · &nbsp;
  <a href="./QuickNotify-Portfolio.pdf"><strong>Portfolio PDF</strong></a> &nbsp; · &nbsp;
  <a href="./workflow.md">Setup and testing</a> &nbsp; · &nbsp;
  <a href="https://miro.com/app/board/uXjVHvjttMo=/?share_link_id=626219976865">Journey map</a>
</p>

# QuickNotify

**IEC Portfolio Project 1 · Hassan Ali**

When a consultant is with a client, a new inquiry can sit in the inbox for hours. I built QuickNotify in Zapier to record the inquiry, acknowledge the customer and alert the owner in one run. The owner can then follow up personally.

## Try a lead

Open the [interactive demo](https://hassan51214786.github.io/portfolio-project-1IEC/#demo), choose **Product photography** and click **Run sample**. Expand each action to inspect the output. The three examples use fictional data and run locally. The demo sends no emails or Slack messages.

| Step | Tool | What happens |
| --- | --- | --- |
| 01 | Google Forms | A new form response starts the Zap. |
| 02 | Google Sheets | A new row preserves the inquiry for follow-up. |
| 03 | Gmail | The owner receives the lead’s details. |
| 04 | Gmail | The customer receives a confirmation. |
| 05 | Slack | The team sees a lead alert in its working channel. |

## Inside the original Zap

[![The five-step QuickNotify workflow in Zapier](./zap.png)](./zap.png)

<details>
<summary><b>Explore the customer journey and the design decisions</b></summary>

I mapped the gap between submitting an inquiry and getting a human reply. A confirmation closes that gap for the customer. The spreadsheet gives the consultant a record to revisit even if a notification gets buried.

[![QuickNotify customer journey and architecture on Miro](./journey.png)](./journey.png)

</details>

## Run locally

Download the repository, extract it and open [index.html](./index.html). No packages, API keys or build step are required. The workflow simulation is in [workflow.js](./workflow.js). The [implementation guide](./workflow.md) describes the original Zap and how to test a separate copy.

The original automation runs in Zapier. This repository contains the portfolio, screenshots and a browser simulation. It contains no connected accounts, customer records or Zapier credentials.

**More IEC work** &nbsp; · &nbsp; [StudyPilot, project 2](https://github.com/hassan51214786/Portfolio-project-2-IEC)

<sub>Hassan Ali · IEC · DM Sans is distributed under the [SIL Open Font License](./OFL.txt).</sub>
