"use strict";

/*
   Operations & Automation Showcase videos.

   To add a video later, add one object to SHOWCASE_VIDEOS.
   Videos are grouped by the group field.
   Keep a matching HTML card in index.html so the showcase
   still reads correctly if JavaScript does not run.
   Download the poster from:
   https://i.ytimg.com/vi/<id>/maxresdefault.jpg
   then compress it to WebP and save it under assets/thumbnails/.
*/

window.SHOWCASE_VIDEOS = [

    {
        id: "agents-ecommerce",
        group: "systems",
        youtubeId: "4FcVkl34zZ8",
        videoTitle: "How I Built a Team of 15 AI Agents for E-Commerce Operations",
        kicker: "AI Agents for Operations",
        title: "How I Built a Team of 15 AI Agents for E-Commerce Operations",
        thumbnail: "assets/thumbnails/ecommerce-15-agents.webp",
        problem: "Orders, shipments and invoices were spread across several systems and inboxes.",
        solution: "I set the handover rules for each specialist. For example, the invoicing agent matches Stripe payments to Trello orders and prepares draft invoices in Xero.",
        summary: "1 coordinator and 14 specialists supporting purchasing, fulfilment, invoicing, customer service and growth, with owner approval built in.",
        impact: null,
        tools: ["Grok Bot", "Stripe", "Trello", "Xero"]
    },

    {
        id: "agents-supply-chain",
        group: "systems",
        youtubeId: "55Y-nitJXXQ",
        videoTitle: "How I Run Supply Chain Operations with 8 AI Agents",
        kicker: "AI Agents for Operations",
        title: "How I Run Supply Chain Operations with 8 AI Agents",
        thumbnail: "assets/thumbnails/supply-chain-8-agents.webp",
        problem: "Daily checks spanned four sales channels, warehouse systems and inboxes.",
        solution: "The coordinator checks Gmail and Slack and routes exceptions to the right specialist. I review proposed changes before they go live.",
        summary: "1 coordinator and 7 specialists running daily supply chain checks across Shopify, Amazon, Walmart and Target, with approval rules I set.",
        impact: null,
        tools: ["Gmail", "Slack", "InfoPlus", "ShipBob"]
    },

    {
        id: "microsoft-365",
        group: "systems",
        youtubeId: "T4P-sKAvKSQ",
        videoTitle: "Microsoft 365 Project Delivery System",
        kicker: "Business systems",
        title: "Microsoft 365 project delivery system",
        thumbnail: "assets/thumbnails/microsoft-365.webp",
        problem: "Project status, milestones, weekly reporting and finance flags were spread across files and messages.",
        solution: "SharePoint, Lists, Forms, Power Automate and Teams hold the project register, milestone ownership, weekly reporting and restricted finance visibility.",
        summary: "Centralises the project register, milestones, weekly reporting and finance flags in SharePoint, Lists and Power Automate.",
        impact: "About 4.5 hours saved per week.",
        tools: ["SharePoint", "Lists", "Power Automate", "Teams"],
        localCaseHref: "#work-sharepoint",
        caseStudyLabel: "Read case study"
    },

    {
        id: "command-center",
        group: "systems",
        youtubeId: "KkHxX_XMlYY",
        videoTitle: "Supply Chain Command Center",
        kicker: "Operating dashboard",
        title: "Supply chain command center",
        thumbnail: "assets/thumbnails/command-center.webp",
        problem: "Inventory, orders, shipments and daily priorities were spread across several systems, so the daily review took too long.",
        solution: "The dashboard shows home, operations and leadership KPI views. Missing source data is shown as a gap rather than filled with an estimate. The demonstration uses synthetic data.",
        summary: "Brings inventory, orders, shipments and daily priorities into one Google Sheets and Apps Script view.",
        impact: "About 5 hours saved per week.",
        tools: ["Google Sheets", "Apps Script", "AI agents"]
    },

    {
        id: "three-systems",
        group: "systems",
        featured: false,
        youtubeId: "32KoNQftmXk",
        videoTitle: "3 Systems, 1 Answer",
        kicker: "Financial controls",
        title: "Three-system financial reconciliation",
        thumbnail: "assets/thumbnails/three-systems-one-answer.webp",
        problem: "Sales reports, paid orders and invoices lived in three separate systems, so reconciling them by hand took hours, especially for historical orders.",
        solution: "Sales reports, paid orders and invoices lived in three separate systems. An authorised user selects a sales report, and the workflow compares paid orders and invoices, then writes an exceptions report. Ledger changes stay out of scope.",
        summary: "Reconciles sales reports, paid orders and Xero invoices across 200 orders, producing an Excel report of matched records and exceptions.",
        impact: "About 8 hours saved per reconciliation.",
        tools: ["n8n", "Trello", "Xero", "Excel", "Google Drive"]
    },

    {
        id: "ai-invoicing",
        group: "finance",
        featured: true,
        youtubeId: "8SFpYiB48Cw",
        videoTitle: "AI Does My Invoicing",
        kicker: "Finance automation",
        title: "Customer order to draft invoice",
        thumbnail: "assets/thumbnails/ai-invoicing.webp",
        problem: "Invoices were keyed by hand from work orders and customer POs spread across two inboxes, which risked billing errors, duplicate invoices and late payment.",
        solution: "When a work order moves to shipping in Trello, an n8n workflow finds the customer's PO in Gmail, Gemini AI reads it, and fixed business rules validate the customer, products, agreed prices and duplicates, then a draft invoice is created in Xero with the PO attached for human approval.",
        summary: "Prepares validated Xero draft invoices from Trello work orders and customer purchase orders, checking agreed prices and duplicates before human approval.",
        impact: "About 5 hours saved per week.",
        tools: ["n8n", "Gemini", "Xero", "Trello", "Gmail", "Google Drive"],
        caseStudyHref: "https://github.com/vicakoyo/victor-ai-automation/tree/main/projects/07-trello-xero-draft-invoicing",
        caseStudyLabel: "Read case study",
        localCaseHref: "#automation-invoicing"
    },

    {
        id: "invoice-backlog",
        group: "finance",
        youtubeId: "9fj8rmmpGPk",
        videoTitle: "Invoice Backlog Automation in n8n",
        kicker: "Finance automation",
        title: "Invoice backlog in controlled batches",
        thumbnail: "assets/thumbnails/invoice-backlog.webp",
        problem: "A backlog of validated orders still needed draft invoices created in Xero without losing batch control or human approval.",
        solution: "Validated orders are processed in controlled batches. Xero is rechecked before a draft invoice is created, and a person still approves the invoice.",
        summary: "Processes a backlog of 200 validated orders in batches, rechecking Xero before each draft invoice.",
        impact: "About 20 hours recovered on a 200-invoice backlog.",
        tools: ["n8n", "Google Drive", "Xero"]
    },

    {
        id: "xero-payments",
        group: "finance",
        youtubeId: "37wigiSzDxY",
        videoTitle: "Automating Xero Payments Safely with n8n",
        kicker: "Financial controls",
        title: "Xero payments with approval controls",
        thumbnail: "assets/thumbnails/xero-payments.webp",
        problem: "Recording customer payments in bulk is easy to get wrong if duplicates, closed periods or missing authorisation are ignored.",
        solution: "The workflow starts with a read-only invoice review, excludes closed periods and ineligible invoices, then waits for explicit authorisation before recording payments.",
        summary: "Records customer payments in Xero only after lock-date checks, human authorisation and a paid-status read-back.",
        impact: "About 5 hours saved per 100-invoice payment run.",
        tools: ["n8n", "Xero"]
    },

    {
        id: "invoice-testing",
        group: "finance",
        youtubeId: "FHM9lxI2rqk",
        videoTitle: "Testing AI Invoice Automation Before Release",
        kicker: "Quality assurance",
        title: "Testing invoice automation before release",
        thumbnail: "assets/thumbnails/invoice-testing.webp",
        problem: "A successful AI demo does not prove invoice extraction will stay reliable after a prompt or rule change.",
        solution: "Five verified purchase orders test extraction, then a second workflow compares a candidate change with the baseline. Tests run without creating or changing Xero invoices.",
        summary: "Checks Gemini purchase-order extraction against verified cases and runs regression tests before live invoicing changes.",
        impact: "About 2.5 hours saved across 4 testing cycles.",
        tools: ["n8n", "Gemini", "Xero"]
    },

    {
        id: "inventory-replenishment",
        group: "supply-chain",
        youtubeId: "R4180VkYsyI",
        videoTitle: "Inventory Replenishment",
        kicker: "Inventory planning",
        title: "Stocktake PDF to replenishment recommendations",
        thumbnail: "assets/thumbnails/inventory-replenishment.webp",
        problem: "Stock levels, customer demand and open supplier orders lived in separate places, so replenishment recommendations were slow and easy to get wrong.",
        solution: "One workflow structures the stocktake and stops unreadable files. A second workflow reconciles preorders, open supplier orders and sales, then saves draft replenishment recommendations for review.",
        summary: "Turns a stocktake PDF into replenishment recommendations after checking demand, open orders and supplier commitments.",
        impact: "About 5 hours saved per week.",
        tools: ["n8n", "Google Drive", "Excel", "Trello"]
    },

    {
        id: "shipping-qc",
        group: "supply-chain",
        youtubeId: "_K2QF8WcXgE",
        videoTitle: "Shipping Preparation and QC Automation",
        kicker: "Shipping quality",
        title: "Catch shipping errors before dispatch",
        thumbnail: "assets/thumbnails/shipping-qc.webp",
        problem: "Small shipping mistakes can cause failed deliveries, extra postage, complaints and rework.",
        solution: "Ready orders go into a postal upload file. Exceptions are held for correction. A second workflow attaches the shipping label and postage invoice to the matching Trello card.",
        summary: "Checks addresses, customs data and missing details before dispatch, then files labels and invoices against the matching order.",
        impact: "About 6 hours saved per week.",
        tools: ["n8n", "Trello", "Google Drive"]
    },

    {
        id: "supplier-po",
        group: "supply-chain",
        youtubeId: "Gfybxx-bgFQ",
        videoTitle: "Supplier PO Automation in n8n",
        kicker: "Demand planning",
        title: "Demand-led order planning",
        thumbnail: "assets/thumbnails/supplier-po.webp",
        problem: "Raising an order is simple. Knowing whether demand is already covered, and which customer order depends on it, is harder.",
        solution: "Requirements are classed as ready to order, already covered or needing investigation. A person approves and sends the order, then a second workflow checks the emailed document.",
        summary: "Links customer demand to draft replenishment orders and records which customer orders each plan covers.",
        impact: "About 5 hours saved per week.",
        tools: ["n8n", "Trello", "Gmail", "Google Drive"]
    },

    {
        id: "shipping-documents",
        group: "supply-chain",
        youtubeId: "N_eBixLvy-c",
        videoTitle: "Shipping Document Automation in n8n",
        kicker: "Document control",
        title: "Match shipping documents to the right order",
        thumbnail: "assets/thumbnails/shipping-documents.webp",
        problem: "Shipping documents arrived across email threads while orders lived in Trello, so files could be missed, misfiled or duplicated.",
        solution: "The workflow searches by the full order reference, checks the document against that order, and uploads it only when it is not already attached.",
        summary: "Matches emailed shipping documents to the exact order, checks confidentiality and files them without duplicates.",
        impact: "About 2.5 hours saved per week.",
        tools: ["n8n", "Gmail", "Trello"]
    }

];


(function () {

    const videos = window.SHOWCASE_VIDEOS;

    if (!Array.isArray(videos) || !videos.length) {
        return;
    }


    function escapeHtml(value) {

        return String(value || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");

    }


    function youtubeWatchUrl(youtubeId) {

        return "https://www.youtube.com/watch?v=" + encodeURIComponent(youtubeId);

    }


    function playerMarkup(video) {

        const watchUrl = youtubeWatchUrl(video.youtubeId);
        const playLabel = "Watch " + video.videoTitle;

        return (
            '<lite-youtube videoid="' + escapeHtml(video.youtubeId) +
            '" playlabel="' + escapeHtml(playLabel) + '">' +
                '<img class="lite-youtube-poster" src="' + escapeHtml(video.thumbnail) +
                '" alt="' + escapeHtml(video.videoTitle + " video thumbnail") +
                '" width="1280" height="720" loading="lazy" decoding="async">' +
            "</lite-youtube>" +
            '<a class="lite-youtube-fallback" href="' + watchUrl +
            '" target="_blank" rel="noopener noreferrer">Watch on YouTube</a>'
        );

    }


    function toolsMarkup(tools) {

        return (tools || []).slice(0, 4).map(tool => {
            return "<span>" + escapeHtml(tool) + "</span>";
        }).join("");

    }


    function galleryMarkup(video) {

        const links = [];

        links.push(
            '<a href="' + youtubeWatchUrl(video.youtubeId) +
            '" target="_blank" rel="noopener noreferrer">Watch walkthrough ↗</a>'
        );

        if (video.caseStudyHref) {
            links.push(
                '<a href="' + escapeHtml(video.caseStudyHref) +
                '" target="_blank" rel="noopener noreferrer">Read case study ↗</a>'
            );
        } else if (video.localCaseHref) {
            links.push(
                '<a href="' + escapeHtml(video.localCaseHref) + '">Read case study ↗</a>'
            );
        } else {
            links.push(
                '<button class="gallery-details-toggle" type="button" aria-expanded="false" aria-controls="details-' +
                escapeHtml(video.id) + '">Read case study ↗</button>'
            );
        }

        const details = (video.caseStudyHref || video.localCaseHref) ? "" : (
            '<div class="gallery-details" id="details-' + escapeHtml(video.id) + '" hidden>' +
                "<p>" + escapeHtml(video.solution) + "</p>" +
            "</div>"
        );

        return (
            '<article class="showcase-card gallery-card" id="showcase-' +
            escapeHtml(video.id) + '">' +
                '<div class="showcase-card-media gallery-media">' +
                    playerMarkup(video) +
                "</div>" +
                '<div class="showcase-card-copy">' +
                    '<p class="section-kicker">' + escapeHtml(video.kicker || video.videoTitle) + "</p>" +
                    '<h3><a href="' + youtubeWatchUrl(video.youtubeId) +
                    '" target="_blank" rel="noopener noreferrer">' + escapeHtml(video.title) + "</a></h3>" +
                    (video.impact ? '<p class="gallery-metric">' + escapeHtml(video.impact) + "</p>" : "") +
                    '<p class="gallery-summary">' + escapeHtml(video.summary || video.solution) + "</p>" +
                    '<div class="showcase-tools">' + toolsMarkup(video.tools) + "</div>" +
                    '<div class="showcase-links gallery-links">' + links.join("") + "</div>" +
                    details +
                "</div>" +
            "</article>"
        );

    }


    const galleryRoot = document.getElementById("showcaseGallery");
    const featuredRoot = document.getElementById("showcaseFeatured");

    if (!galleryRoot) {
        return;
    }

    if (featuredRoot) {
        featuredRoot.innerHTML = "";
    }

    const groups = [
        { id: "systems", title: "Systems", className: "showcase-group showcase-group-systems" },
        { id: "finance", title: "n8n finance automations", className: "showcase-group showcase-group-finance" },
        { id: "supply-chain", title: "Supply chain automations", className: "showcase-group" }
    ];

    galleryRoot.innerHTML = groups.map(group => {
        const items = videos.filter(video => video.group === group.id);
        const gridId = group.id === "finance" ? ' id="showcaseGrid"' : "";

        return (
            '<section class="' + group.className + '" aria-labelledby="group-' + group.id + '">' +
                '<h3 id="group-' + group.id + '">' + escapeHtml(group.title) + "</h3>" +
                '<div class="showcase-grid showcase-gallery"' + gridId + ">" +
                    items.map(galleryMarkup).join("") +
                "</div>" +
            "</section>"
        );
    }).join("");

})();
