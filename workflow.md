# QuickNotify implementation guide

The [original workflow](./zap.png) has a Google Forms trigger followed by four actions. The browser demo recreates the outputs with fictional inquiries. This guide describes how to build an equivalent Zap in your own workspace.

## Prepare the form and lead log

Create a form that collects a name, a validated email address, a service and an inquiry. Add a spreadsheet with a header row for submission time, name, email, service, message and follow-up status. These are suggested field names for reproducing the workflow.

## Connect the five steps

| Order | Zapier event | Suggested mapping |
| --- | --- | --- |
| 1 | Google Forms · New Form Response | Select the lead form. Use a test response to identify each field. |
| 2 | Google Sheets · Create Spreadsheet Row | Map the form fields into one row. Give new leads the initial status “New”. |
| 3 | Gmail · Send Email | Use the owner's address as the fixed recipient. Include the service, name, reply address and inquiry. |
| 4 | Gmail · Send Email | Map the recipient to the form email. Use the name and service in the confirmation. |
| 5 | Slack · Send Channel Message | Select a private team channel. Include the service and a pointer to the lead log. |

## Sample messages

**Owner alert**

> New product photography inquiry from Zain Khan. Can you photograph twelve products for our spring collection? Reply to zain@example.com.

**Customer confirmation**

> Hi Zain, thanks for getting in touch about product photography. We’ll review your request and follow up by email.

**Team alert**

> Zain Khan requested product photography. Check the latest entry in the lead log before replying.

## Check before enabling the Zap

Use inboxes you control and a dedicated test channel. Actions in Zapier can actually send messages.

- Submit one test inquiry and verify that only one row is appended.
- Verify the two recipient mappings separately. The customer should only receive the confirmation.
- Inspect the Slack alert for excess personal details.
- Try a second service and compare the response with the first. Check the template for stale values.
- If an action fails, review the Zap history and earlier outputs before replaying it. A replay could duplicate a row or an email.

## Assessing the outcome

Compare submission and confirmation timestamps, the number of submissions with matching rows and the time until a personal reply. The original project describes intended improvements. The sample animation does not measure production latency or conversion rates.
