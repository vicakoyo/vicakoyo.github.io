"use strict";

/*
   Operations & Automation Showcase videos.

   To add a video later, add one object to SHOWCASE_VIDEOS.
   The first item with featured: true is the large player.
   Every other item becomes a card in the responsive grid.

   Required fields:
   - id, youtubeId, videoTitle, title
   - thumbnail (local 16:9 WebP, about 50 to 150 KB)
   - problem, solution, impact, tools

   Optional fields:
   - caseStudyHref, caseStudyLabel, localCaseHref

   Keep a matching HTML card in index.html so the showcase
   still reads correctly if JavaScript does not run.
   Download the poster from:
   https://i.ytimg.com/vi/<id>/maxresdefault.jpg
   then compress it to WebP and save it under assets/thumbnails/.
*/

window.SHOWCASE_VIDEOS = [

    {
        id: "ai-invoicing",
        featured: true,
        youtubeId: "8SFpYiB48Cw",
        videoTitle: "AI Does My Invoicing",
        title: "Purchase order to draft invoice",
        thumbnail: "assets/thumbnails/ai-invoicing.webp",
        problem: "Invoices were keyed by hand from work orders and customer POs spread across two inboxes, which risked billing errors, duplicate invoices and late payment.",
        solution: "When a work order moves to shipping in Trello, an n8n workflow finds the customer's PO in Gmail, Gemini AI reads it, and fixed business rules validate the customer, products, agreed prices and duplicates, then a draft invoice is created in Xero with the PO attached for human approval.",
        impact: "About 5 hours saved a week",
        tools: [
            "n8n",
            "Gemini",
            "Xero",
            "Trello",
            "Gmail",
            "Google Drive"
        ],
        caseStudyHref: "https://github.com/vicakoyo/victor-ai-automation/tree/main/projects/07-trello-xero-draft-invoicing",
        caseStudyLabel: "View invoicing case study",
        localCaseHref: "#automation-invoicing"
    },

    {
        id: "three-systems",
        featured: false,
        youtubeId: "32KoNQftmXk",
        videoTitle: "3 Systems, 1 Answer",
        title: "Three-system financial reconciliation",
        thumbnail: "assets/thumbnails/three-systems-one-answer.webp",
        problem: "Sales reports, paid orders and invoices lived in three separate systems, so reconciling them by hand took hours, especially for historical orders.",
        solution: "An authorised user picks a sales report in Google Drive, and n8n pulls paid orders from Trello and invoices from Xero (read-only, no ledger changes), compares all three and sorts every order into ready to invoice, already invoiced, or exceptions, saving an Excel exceptions report.",
        impact: "About 8 hours saved per reconciliation",
        tools: [
            "n8n",
            "Trello",
            "Xero",
            "Excel",
            "Google Drive"
        ]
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


    function playerMarkup(video, loading) {

        const watchUrl = youtubeWatchUrl(video.youtubeId);
        const playLabel = "Watch " + video.videoTitle;

        return (
            '<lite-youtube videoid="' + escapeHtml(video.youtubeId) +
            '" playlabel="' + escapeHtml(playLabel) + '">' +
                '<img class="lite-youtube-poster" src="' + escapeHtml(video.thumbnail) +
                '" alt="' + escapeHtml(video.videoTitle + " video thumbnail") +
                '" width="1280" height="720" loading="' + loading +
                '" decoding="async">' +
            "</lite-youtube>" +
            '<a class="lite-youtube-fallback" href="' + watchUrl +
            '" target="_blank" rel="noopener noreferrer">Watch on YouTube</a>'
        );

    }


    function toolsMarkup(tools) {

        return (tools || []).map(tool => {
            return "<span>" + escapeHtml(tool) + "</span>";
        }).join("");

    }


    function detailsMarkup(video) {

        const links = [];

        links.push(
            '<a href="' + youtubeWatchUrl(video.youtubeId) +
            '" target="_blank" rel="noopener noreferrer">Watch on YouTube</a>'
        );

        if (video.localCaseHref) {
            links.push(
                '<a href="' + escapeHtml(video.localCaseHref) + '">See related case study</a>'
            );
        }

        if (video.caseStudyHref) {
            links.push(
                '<a href="' + escapeHtml(video.caseStudyHref) +
                '" target="_blank" rel="noopener noreferrer">' +
                escapeHtml(video.caseStudyLabel || "View case study") +
                "</a>"
            );
        }

        return (
            '<p class="showcase-kicker">' + escapeHtml(video.videoTitle) + "</p>" +
            "<h3>" + escapeHtml(video.title) + "</h3>" +
            '<dl class="showcase-details">' +
                "<div><dt>Problem</dt><dd>" + escapeHtml(video.problem) + "</dd></div>" +
                "<div><dt>Solution</dt><dd>" + escapeHtml(video.solution) + "</dd></div>" +
                "<div><dt>Impact</dt><dd>" + escapeHtml(video.impact) + "</dd></div>" +
            "</dl>" +
            '<div class="showcase-tools">' + toolsMarkup(video.tools) + "</div>" +
            '<div class="showcase-links">' + links.join("") + "</div>"
        );

    }


    function galleryMarkup(video) {

        const summaries = {
            "ai-invoicing": "Prepares validated Xero draft invoices from Trello work orders and customer purchase orders, checking agreed prices and duplicates, then holding each draft for human approval.",
            "three-systems": "Reconciles sales reports, paid orders and Xero invoices across 200 orders, then produces an Excel report of matched records and exceptions for focused review by the team."
        };

        const links = [];

        links.push(
            '<a href="' + youtubeWatchUrl(video.youtubeId) +
            '" target="_blank" rel="noopener noreferrer">Watch walkthrough</a>'
        );

        if (video.caseStudyHref) {
            links.push(
                '<a href="' + escapeHtml(video.caseStudyHref) +
                '" target="_blank" rel="noopener noreferrer">Case study</a>'
            );
        } else {
            links.push(
                '<button class="case-cta gallery-details-toggle" type="button" aria-expanded="false" aria-controls="details-' +
                escapeHtml(video.id) + '">Case study</button>'
            );
        }

        const details = video.caseStudyHref ? "" : (
            '<div class="gallery-details" id="details-' + escapeHtml(video.id) + '" hidden>' +
                "<p>" + escapeHtml(video.solution) + "</p>" +
            "</div>"
        );

        return (
            '<article class="showcase-card gallery-card reveal" id="showcase-' +
            escapeHtml(video.id) + '">' +
                '<div class="showcase-card-media gallery-media">' +
                    playerMarkup(video, "lazy") +
                "</div>" +
                '<div class="showcase-card-copy">' +
                    '<p class="section-kicker">' + escapeHtml(video.videoTitle) + "</p>" +
                    '<h3><a href="' + youtubeWatchUrl(video.youtubeId) +
                    '" target="_blank" rel="noopener noreferrer">' + escapeHtml(video.title) + "</a></h3>" +
                    '<p class="gallery-metric"><a href="' + youtubeWatchUrl(video.youtubeId) +
                    '" target="_blank" rel="noopener noreferrer">' + escapeHtml(video.impact) +
                    ". Watch " + escapeHtml(video.videoTitle) + "</a></p>" +
                    '<p class="gallery-summary">' + escapeHtml(summaries[video.id] || video.solution) + "</p>" +
                    '<div class="showcase-tools">' + toolsMarkup((video.tools || []).slice(0, 4)) + "</div>" +
                    '<div class="showcase-links gallery-links">' + links.join("") + "</div>" +
                    details +
                "</div>" +
            "</article>"
        );

    }


    const featuredRoot = document.getElementById("showcaseFeatured");
    const gridRoot = document.getElementById("showcaseGrid");

    if (!featuredRoot || !gridRoot) {
        return;
    }


    const featured =
        videos.find(video => video.featured) ||
        videos[0];

    const rest = videos.filter(video => video !== featured);

    featuredRoot.innerHTML = "";
    gridRoot.innerHTML = videos.map(galleryMarkup).join("");

})();
