# vicakoyo.github.io

Professional portfolio of Victor Akoyo: Operations and Business Operations, with supply chain, quality and automation as supporting proof.

Live site: [https://victorakoyo.com/](https://victorakoyo.com/)

## Showcase videos

The Operations and Automation Showcase uses click-to-load YouTube players. The poster stays in place until a visitor presses play. Captions stay off by default (`cc_load_policy=0`, `cc_lang_pref=none`, `iv_load_policy=3`, `rel=0`).

Video data lives in `assets/showcase-videos.js`. Matching cards are also written in `index.html` so the gallery still reads if JavaScript does not run.

### Systems

- [How I Built a Team of 15 AI Agents for E-Commerce Operations](https://youtu.be/4FcVkl34zZ8): 1 coordinator and 14 specialists supporting purchasing, fulfilment, invoicing, customer service and growth, with owner approval built in.
- [How I Run Supply Chain Operations with 8 AI Agents](https://youtu.be/55Y-nitJXXQ): 1 coordinator and 7 specialists running daily supply chain checks across Shopify, Amazon, Walmart and Target, with approval rules I set.
- [Microsoft 365 Project Delivery System](https://youtu.be/T4P-sKAvKSQ): centralises the project register, milestones, weekly reporting and finance flags in SharePoint, Lists and Power Automate.
- [Supply Chain Command Center](https://youtu.be/KkHxX_XMlYY): brings inventory, orders, shipments and daily priorities into one Google Sheets and Apps Script view.
- [3 Systems, 1 Answer](https://youtu.be/32KoNQftmXk): reconciles sales reports, paid orders and Xero invoices, then writes an exceptions report.

### n8n finance automations

- [AI Does My Invoicing](https://youtu.be/8SFpYiB48Cw): prepares validated Xero draft invoices from Trello work orders and customer purchase orders.
- [Invoice Backlog Automation in n8n](https://youtu.be/9fj8rmmpGPk): processes 200 validated orders in batches and rechecks Xero before each draft invoice.
- [Automating Xero Payments Safely with n8n](https://youtu.be/37wigiSzDxY): records customer payments only after lock-date checks, human authorisation and a paid-status read-back.
- [Testing AI Invoice Automation Before Release](https://youtu.be/FHM9lxI2rqk): tests Gemini purchase-order extraction and runs regression checks before live invoicing changes.

### Supply chain automations

- [Inventory Replenishment](https://youtu.be/R4180VkYsyI): turns a stocktake PDF into replenishment recommendations after checking demand and open supplier orders.
- [Shipping Preparation and QC Automation](https://youtu.be/_K2QF8WcXgE): catches address, customs and missing-detail errors before dispatch.
- [Supplier PO Automation in n8n](https://youtu.be/Gfybxx-bgFQ): demand-led order planning that links customer demand to replenishment orders and records which customer orders each plan covers.
- [Shipping Document Automation in n8n](https://youtu.be/N_eBixLvy-c): matches emailed shipping documents to the exact order and files them without duplicates.

## Add a showcase video

1. Download the YouTube poster from `https://i.ytimg.com/vi/<id>/maxresdefault.jpg`.
2. Crop it to 16:9, compress it to WebP at about 50 to 150 KB, and save it in `assets/thumbnails/`.
3. Add one object to `SHOWCASE_VIDEOS` with `id`, `group`, `youtubeId`, `videoTitle`, `title`, `thumbnail`, `summary`, `problem`, `solution`, `impact` and `tools`.
4. Copy the matching card markup in `index.html` so the showcase still reads correctly if JavaScript does not run.
5. Add the video to the list above.

Do not commit MP4 files. Videos stay on YouTube and load only after a visitor presses play.
